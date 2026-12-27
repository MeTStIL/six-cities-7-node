import { inject, injectable } from 'inversify';
import type { NextFunction } from 'express';
import { StatusCodes } from 'http-status-codes';
import { STATUS_CODES } from 'node:http';
import { ApplicationError, Component } from '../../../types';
import { createErrorObject } from '../../../helpers';
import type { ILogger } from '../../logger';
import { HttpError } from '../errors';
import type { TRequest, TResponse } from '../types';
import type { IExceptionFilter } from './exception-filter.interface';

const HTTP_ERROR_STATUS_RANGE = {
  min: 400,
  max: 599,
} as const;

@injectable()
export class HttpErrorExceptionFilter implements IExceptionFilter {
  constructor(@inject(Component.Logger) private readonly logger: ILogger) {
    this.logger.info('Register HttpErrorExceptionFilter');
  }

  private isExpressHttpError(error: unknown): error is Error & { status: number } {
    return (
      error instanceof Error &&
      'status' in error &&
      typeof error.status === 'number' &&
      Number.isInteger(error.status) &&
      error.status >= HTTP_ERROR_STATUS_RANGE.min &&
      error.status <= HTTP_ERROR_STATUS_RANGE.max
    );
  }

  public catch(
    error: unknown,
    req: TRequest,
    res: TResponse<ReturnType<typeof createErrorObject>>,
    next: NextFunction,
  ): void {
    if (!(error instanceof HttpError) && !this.isExpressHttpError(error)) {
      return next(error);
    }

    if (res.headersSent) {
      this.logger.error(error.message, error);
      next(error);
      return;
    }

    const statusCode = error instanceof HttpError ? error.httpStatusCode : error.status;
    const message = error instanceof HttpError ? error.message : (STATUS_CODES[statusCode] ?? 'Error');

    if (statusCode < StatusCodes.INTERNAL_SERVER_ERROR) {
      this.logger.warn(`[HttpErrorException]: ${req.path} # ${message}`);
    } else {
      this.logger.error(`[HttpErrorException]: ${req.path} # ${message}`, error);
    }

    res.status(statusCode).json(createErrorObject(ApplicationError.CommonError, message));
  }
}
