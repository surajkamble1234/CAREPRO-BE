import { Request, Response } from 'express';
import { AuthService } from '@modules/auth/services/auth.service';
import { SignupDTOSchema, LoginDTOSchema, RefreshTokenDTOSchema } from '@modules/auth/dtos/auth.dto';
import { ApiResponse } from '@core/utils/api-response';

export class AuthController {
  static async signup(req: Request, res: Response) {
    const validatedBody = SignupDTOSchema.parse(req.body);
    const result = await AuthService.signup(validatedBody);

    return ApiResponse.success({
      res,
      statusCode: 201,
      message: 'Staff user registered successfully',
      data: result,
    });
  }

  static async login(req: Request, res: Response) {
    const validatedBody = LoginDTOSchema.parse(req.body);
    const result = await AuthService.login(validatedBody);

    return ApiResponse.success({
      res,
      message: 'Login successful',
      data: result,
    });
  }

  static async refreshToken(req: Request, res: Response) {
    const validatedBody = RefreshTokenDTOSchema.parse(req.body);
    const result = await AuthService.refreshToken(validatedBody.refreshToken);

    return ApiResponse.success({
      res,
      message: 'Token refreshed successfully',
      data: result,
    });
  }

  static async logout(req: Request, res: Response) {
    if (req.user?.userId) {
      await AuthService.logout(req.user.userId);
    }

    return ApiResponse.success({
      res,
      message: 'Logout successful',
    });
  }

  static async me(req: Request, res: Response) {
    const user = await AuthService.getCurrentUser(req.user!.userId);

    return ApiResponse.success({
      res,
      message: 'User profile retrieved successfully',
      data: user,
    });
  }

  static async seedDemo(_req: Request, res: Response) {
    const seedResults = await AuthService.seedDemoUsers();

    return ApiResponse.success({
      res,
      message: 'HMS 19 Role Demo accounts seeded successfully',
      data: seedResults,
    });
  }
}
