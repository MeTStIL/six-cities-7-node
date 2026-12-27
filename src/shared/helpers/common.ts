import { plainToInstance, type ClassConstructor } from 'class-transformer';
import { StatusCodes } from 'http-status-codes';
import { isObjectIdOrHexString } from 'mongoose';
import { HttpError, IValidationErrorField } from '../libs';
import { ValidationError } from 'class-validator';
import { ApplicationError } from '../types';

export const fillDTO = <T>(dto: ClassConstructor<T>, source: object): T =>
  plainToInstance(dto, source, { excludeExtraneousValues: true });

export const getObjectId = (value: unknown, field: string): string => {
  if (typeof value !== 'string' || !isObjectIdOrHexString(value)) {
    throw new HttpError(StatusCodes.BAD_REQUEST, `${field} must be a MongoDB ObjectId.`);
  }

  return value;
};

const SENSITIVE_VALIDATION_FIELDS: ReadonlySet<string> = new Set(['password']);

export const reduceValidationErrors = (
  errors: Array<ValidationError>,
  parentPath = '',
): Array<IValidationErrorField> =>
  errors.flatMap(({ property, value, constraints, children }) => {
    const fieldPath = parentPath ? `${parentPath}.${property}` : property;
    const currentErrors: Array<IValidationErrorField> = [];

    if (constraints) {
      const errorField: IValidationErrorField = {
        property: fieldPath,
        messages: Object.values(constraints),
      };

      if (!SENSITIVE_VALIDATION_FIELDS.has(property)) {
        errorField.value = value;
      }

      currentErrors.push(errorField);
    }

    if (children && children.length > 0) {
      currentErrors.push(...reduceValidationErrors(children, fieldPath));
    }

    return currentErrors;
  });

export const createErrorObject = (
  errorType: ApplicationError,
  error: string,
  details: Array<IValidationErrorField> = [],
) => ({ errorType, error, details });

export const getFullServerPath = (host: string, port: number): string => `http://${host}:${port}`;
