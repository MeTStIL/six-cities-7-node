import type { NextFunction } from 'express';
import { StatusCodes } from 'http-status-codes';
import { HttpError } from '../errors';
import type { TRequest, TResponse } from '../types';
import type { IMiddleware } from './middleware.interface';

export class PrivateRouteMiddleware implements IMiddleware {
  public async execute({ tokenPayload }: TRequest, _res: TResponse, next: NextFunction): Promise<void> {
    if (!tokenPayload) {
      throw new HttpError(StatusCodes.UNAUTHORIZED, 'Unauthorized', 'PrivateRouteMiddleware');
    }

    next();
  }
}
