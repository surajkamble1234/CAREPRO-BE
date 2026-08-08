import { Router } from 'express';
import { AuthController } from '@modules/auth/controllers/auth.controller';
import { authenticate } from '@core/guards/auth.guard';

const router = Router();

// Public Authentication Routes
router.post('/signup', AuthController.signup);
router.post('/login', AuthController.login);
router.post('/refresh-token', AuthController.refreshToken);
router.post('/seed-demo', AuthController.seedDemo);

// Protected Routes (Require Valid JWT Access Token)
router.get('/me', authenticate, AuthController.me);
router.post('/logout', authenticate, AuthController.logout);

export default router;
