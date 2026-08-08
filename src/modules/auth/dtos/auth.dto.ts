import { z } from 'zod';
import { HMSRole } from '@modules/rbac/rbac.types';

export const SignupDTOSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.nativeEnum(HMSRole).default(HMSRole.RECEPTIONIST),
  department: z.string().optional(),
  employeeId: z.string().optional(),
  phoneNumber: z.string().optional(),
});

export const LoginDTOSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const RefreshTokenDTOSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh Token is required'),
});

export type SignupDTO = z.infer<typeof SignupDTOSchema>;
export type LoginDTO = z.infer<typeof LoginDTOSchema>;
export type RefreshTokenDTO = z.infer<typeof RefreshTokenDTOSchema>;
