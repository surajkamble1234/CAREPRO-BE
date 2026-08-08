import { Request, Response, NextFunction } from 'express';
import { ForbiddenError, UnauthorizedError } from '@core/errors/app.error';
import { HMSRole } from '@modules/rbac/rbac.types';

export const authorizeRoles = (...allowedRoles: HMSRole[]) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      throw new UnauthorizedError('User unauthenticated');
    }

    if (req.user.role === HMSRole.SUPER_ADMIN) {
      return next(); // Super Admin bypasses all role restrictions
    }

    if (!allowedRoles.includes(req.user.role)) {
      throw new ForbiddenError(
        `Forbidden: Role '${req.user.role}' does not have permission to access this resource`
      );
    }

    next();
  };
};
