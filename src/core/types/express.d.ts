import { TokenPayload } from '@core/utils/jwt.util';

declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload;
    }
  }
}
