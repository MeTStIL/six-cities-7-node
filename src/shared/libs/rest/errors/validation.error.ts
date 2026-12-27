import { HttpError } from './http-error';
import { IValidationErrorField } from '../types';
import { StatusCodes } from 'http-status-codes';

export class ValidationError extends HttpError {
  public details: Array<IValidationErrorField> = [];

  constructor(message: string, errors: Array<IValidationErrorField>) {
    super(StatusCodes.BAD_REQUEST, message);
    this.details = errors;
  }
}
