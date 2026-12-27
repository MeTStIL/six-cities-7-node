import { inject, injectable } from 'inversify';
import type { NextFunction } from 'express';
import { createErrorObject } from '../../helpers';
import type { IExceptionFilter, ILogger, TRequest, TResponse } from '../../libs';
import { ApplicationError, Component } from '../../types';
import { BaseUserException } from './exceptions';

@injectable()
export class AuthExceptionFilter implements IExceptionFilter {
  constructor(@inject(Component.Logger) private readonly logger: ILogger) {
    this.logger.info('Register AuthExceptionFilter');
  }

  public catch(
    error: unknown,
    _req: TRequest,
    res: TResponse<ReturnType<typeof createErrorObject>>,
    next: NextFunction,
  ): void {
    if (!(error instanceof BaseUserException)) {
      return next(error);
    }

    if (res.headersSent) {
      this.logger.error(error.message, error);
      next(error);
      return;
    }

    this.logger.error(`[AuthModule] ${error.message}`, error);
    res
      .status(error.httpStatusCode)
      .json(createErrorObject(ApplicationError.CommonError, error.message));
  }
}
