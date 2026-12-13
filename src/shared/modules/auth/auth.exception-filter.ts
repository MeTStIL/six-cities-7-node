import { ErrorRdo, IExceptionFilter, ILogger, TRequest, TResponse } from '../../libs';
import { inject, injectable } from 'inversify';
import { Component } from '../../types';
import { BaseUserException } from './exceptions';
import { NextFunction } from 'express';
import { STATUS_CODES } from 'node:http';

@injectable()
export class AuthExceptionFilter implements IExceptionFilter {
  constructor(@inject(Component.Logger) private readonly logger: ILogger) {
    this.logger.info('Register AuthExceptionFilter');
  }

  public catch(error: unknown, _req: TRequest, res: TResponse<ErrorRdo>, next: NextFunction): void {
    if (!(error instanceof BaseUserException)) {
      return next(error);
    }

    this.logger.error(error.message, error);
    const errorName = STATUS_CODES[error.httpStatusCode] ?? 'Error';
    res.status(error.httpStatusCode).json(new ErrorRdo(errorName, error.message));
  }
}
