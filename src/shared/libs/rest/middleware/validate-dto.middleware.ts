import { ClassConstructor, plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { HttpError } from '../errors';
import { IMiddleware } from './middleware.interface';
import { ValidationError } from '../errors';
import { reduceValidationErrors } from '../../../helpers';

export class ValidateDtoMiddleware implements IMiddleware {
  constructor(private dto: ClassConstructor<object>) {}

  public async execute({ body, path }: Request, _res: Response, next: NextFunction): Promise<void> {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new HttpError(StatusCodes.BAD_REQUEST, 'Request body must be a JSON object.');
    }

    const dtoInstance = plainToInstance(this.dto, body);
    const errors = await validate(dtoInstance, {
      forbidUnknownValues: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    });

    if (errors.length > 0) {
      throw new ValidationError(`Validation error: ${path}`, reduceValidationErrors(errors));
    }

    next();
  }
}
