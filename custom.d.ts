import type { TTokenPayload } from './src/shared';

declare module 'express-serve-static-core' {
  export interface Request {
    tokenPayload?: TTokenPayload;
  }
}
