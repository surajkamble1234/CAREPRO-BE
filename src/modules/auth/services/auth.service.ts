import { User } from '@modules/auth/models/user.model';
import { SignupDTO, LoginDTO } from '@modules/auth/dtos/auth.dto';
import { UnauthorizedError, ConflictError, NotFoundError } from '@core/errors/app.error';
import { JwtUtil } from '@core/utils/jwt.util';
import { HMSRole, ROLE_DISPLAY_NAMES } from '@modules/rbac/rbac.types';

export class AuthService {
  static async signup(dto: SignupDTO) {
    const existingUser = await User.findOne({ email: dto.email.toLowerCase() });
    if (existingUser) {
      throw new ConflictError('User with this email already exists');
    }

    const user = new User({
      name: dto.name,
      email: dto.email.toLowerCase(),
      password: dto.password,
      role: dto.role,
      department: dto.department,
      employeeId: dto.employeeId,
      phoneNumber: dto.phoneNumber,
    });

    await user.save();

    const tokenPayload = { userId: user._id.toString(), email: user.email, role: user.role };
    const accessToken = JwtUtil.generateAccessToken(tokenPayload);
    const refreshToken = JwtUtil.generateRefreshToken(tokenPayload);

    user.refreshToken = refreshToken;
    user.lastLoginAt = new Date();
    await user.save();

    return {
      user: user.toJSON(),
      tokens: {
        accessToken,
        refreshToken,
      },
    };
  }

  static async login(dto: LoginDTO) {
    const user = await User.findOne({ email: dto.email.toLowerCase() }).select('+password');
    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    if (!user.isActive) {
      throw new UnauthorizedError('Account is deactivated. Please contact Super Admin.');
    }

    const isMatch = await user.comparePassword(dto.password);
    if (!isMatch) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const tokenPayload = { userId: user._id.toString(), email: user.email, role: user.role };
    const accessToken = JwtUtil.generateAccessToken(tokenPayload);
    const refreshToken = JwtUtil.generateRefreshToken(tokenPayload);

    user.refreshToken = refreshToken;
    user.lastLoginAt = new Date();
    await user.save();

    return {
      user: user.toJSON(),
      tokens: {
        accessToken,
        refreshToken,
      },
    };
  }

  static async refreshToken(incomingRefreshToken: string) {
    let payload;
    try {
      payload = JwtUtil.verifyRefreshToken(incomingRefreshToken);
    } catch (_err) {
      throw new UnauthorizedError('Invalid or expired refresh token');
    }

    const user = await User.findById(payload.userId).select('+refreshToken');
    if (!user || user.refreshToken !== incomingRefreshToken) {
      throw new UnauthorizedError('Invalid refresh token session');
    }

    const tokenPayload = { userId: user._id.toString(), email: user.email, role: user.role };
    const newAccessToken = JwtUtil.generateAccessToken(tokenPayload);
    const newRefreshToken = JwtUtil.generateRefreshToken(tokenPayload);

    user.refreshToken = newRefreshToken;
    await user.save();

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  }

  static async logout(userId: string) {
    await User.findByIdAndUpdate(userId, { refreshToken: null });
    return true;
  }

  static async getCurrentUser(userId: string) {
    const user = await User.findById(userId);
    if (!user) {
      throw new NotFoundError('User profile not found');
    }
    return user.toJSON();
  }

  static async seedDemoUsers() {
    const createdUsers = [];
    const roles = Object.values(HMSRole);
    const defaultPassword = 'maxzom@2026';

    for (const role of roles) {
      const emailPrefix = role.toLowerCase().replace(/_/g, '');
      const email = `${emailPrefix}@maxzom.in`;
      let existing = await User.findOne({ email }).select('+password');

      if (!existing) {
        existing = new User({
          name: `${ROLE_DISPLAY_NAMES[role]}`,
          email,
          password: defaultPassword,
          role,
          department: ROLE_DISPLAY_NAMES[role],
          employeeId: `MX-${role.substring(0, 4)}-001`,
          isActive: true,
        });
        await existing.save();
        createdUsers.push({ email, role, defaultPassword });
      } else {
        existing.password = defaultPassword;
        await existing.save();
        createdUsers.push({ email, role, defaultPassword, note: 'Updated password' });
      }
    }

    return createdUsers;
  }
}
