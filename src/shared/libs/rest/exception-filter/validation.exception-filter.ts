import { inject, injectable } from 'inversify';
import { IExceptionFilter } from './exception-filter.interface';
import { ApplicationError, Component } from '../../../types';
import { ILogger } from '../../logger';
import { NextFunction } from 'express';
import { ValidationError } from '../errors';
import { StatusCodes } from 'http-status-codes';
import { createErrorObject } from '../../../helpers';
import type { TRequest, TResponse } from '../types';

@injectable()
export class ValidationExceptionFilter implements IExceptionFilter {
  constructor(@inject(Component.Logger) private readonly logger: ILogger) {
    this.logger.info('Register ValidationExceptionFilter');
  }

  public catch(
    error: unknown,
    _req: TRequest,
    res: TResponse<ReturnType<typeof createErrorObject>>,
    next: NextFunction,
  ): void {
    if (!(error instanceof ValidationError)) {
      return next(error);
    }

    this.logger.error(`[ValidationException]: ${error.message}`, error);

    error.details.forEach((errorField) => this.logger.warn(`[${errorField.property}] — ${errorField.messages}`));

    res
      .status(StatusCodes.BAD_REQUEST)
      .json(createErrorObject(ApplicationError.ValidationError, error.message, error.details));
  }
}
