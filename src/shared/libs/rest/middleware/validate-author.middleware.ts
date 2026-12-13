import type { NextFunction } from 'express';
import { StatusCodes } from 'http-status-codes';
import type { IDocumentAuthor } from '../../../types';
import { HttpError } from '../errors';
import type { TRequest, TResponse } from '../types';
import type { IMiddleware } from './middleware.interface';

export class ValidateAuthorMiddleware implements IMiddleware {
  constructor(
    private readonly service: IDocumentAuthor,
    private readonly paramName: string,
  ) {}

  public async execute({ params, tokenPayload }: TRequest, _res: TResponse, next: NextFunction): Promise<void> {
    if (!tokenPayload || !(await this.service.isAuthor(params[this.paramName], tokenPayload.id))) {
      throw new HttpError(StatusCodes.FORBIDDEN, 'Access denied.', 'ValidateAuthorMiddleware');
    }

    next();
  }
}
