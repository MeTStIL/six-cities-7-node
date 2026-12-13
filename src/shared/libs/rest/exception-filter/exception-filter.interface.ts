import type { NextFunction } from 'express';
import type { TRequest, TResponse } from '../types';

export interface IExceptionFilter {
  catch: (error: Error, req: TRequest, res: TResponse, next: NextFunction) => void;
}
