import type { NextFunction } from 'express';
import { getObjectId } from '../../../helpers/requests';
import type { TRequest, TResponse } from '../types/requests.type';
import type { IMiddleware } from './middleware.interface';

export class ValidateObjectIdMiddleware implements IMiddleware {
  constructor(private readonly param: string) {}

  public execute({ params }: TRequest, _res: TResponse, next: NextFunction): void {
    getObjectId(params[this.param], this.param);
    next();
  }
}
