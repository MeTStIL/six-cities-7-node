import { inject, injectable } from 'inversify';
import type { NextFunction } from 'express';
import { StatusCodes } from 'http-status-codes';
import { ApplicationError, Component } from '../../../types';
import { createErrorObject } from '../../../helpers';
import type { ILogger } from '../../logger';
import type { TRequest, TResponse } from '../types';
import type { IExceptionFilter } from './exception-filter.interface';

@injectable()
export class AppExceptionFilter implements IExceptionFilter {
  constructor(@inject(Component.Logger) private readonly logger: ILogger) {
    this.logger.info('Register AppExceptionFilter');
  }

  public catch(
    error: Error,
    _req: TRequest,
    res: TResponse<ReturnType<typeof createErrorObject>>,
    next: NextFunction,
  ): void {
    if (res.headersSent) {
      this.logger.error(error.message, error);
      next(error);
      return;
    }

    this.logger.error(error.message, error);
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json(createErrorObject(ApplicationError.ServiceError, error.message));
  }
}
