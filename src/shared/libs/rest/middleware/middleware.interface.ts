import type { NextFunction } from 'express';
import type { TRequest, TResponse } from '../types/requests.type';

export interface IMiddleware {
  execute(req: TRequest, res: TResponse, next: NextFunction): void | Promise<void>;
}
