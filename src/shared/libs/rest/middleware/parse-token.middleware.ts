import type { TTokenPayload } from '../../../modules';
import type { IMiddleware } from './middleware.interface';
import type { NextFunction } from 'express';
import type { TRequest, TResponse } from '../types';
import { jwtVerify } from 'jose';
import { createSecretKey } from 'node:crypto';
import { isObjectIdOrHexString } from 'mongoose';
import { HttpError } from '../errors';
import { StatusCodes } from 'http-status-codes';

const CONFIG = {
  splitSymbol: ' ',
  bearerScheme: 'bearer',
  partsCount: 2,
} as const;

const isTokenPayload = (payload: unknown): payload is TTokenPayload =>
  typeof payload === 'object' &&
  payload !== null &&
  'email' in payload &&
  typeof payload.email === 'string' &&
  'id' in payload &&
  typeof payload.id === 'string' &&
  isObjectIdOrHexString(payload.id);

export class ParseTokenMiddleware implements IMiddleware {
  constructor(private readonly jwtSecret: string) {}

  public async execute(req: TRequest, _res: TResponse, next: NextFunction): Promise<void> {
    const authorizationHeader = req.headers?.authorization;

    if (!authorizationHeader) {
      return next();
    }

    try {
      const parts = authorizationHeader.trim().split(CONFIG.splitSymbol);
      const [scheme, token] = parts;

      if (parts.length !== CONFIG.partsCount || scheme.toLowerCase() !== CONFIG.bearerScheme || !token) {
        throw new Error('Invalid authorization header');
      }

      const { payload } = await jwtVerify(token, createSecretKey(this.jwtSecret, 'utf-8'));

      if (!isTokenPayload(payload)) {
        throw new Error('Invalid token payload');
      }

      req.tokenPayload = { id: payload.id, email: payload.email };
      return next();
    } catch {
      return next(new HttpError(StatusCodes.UNAUTHORIZED, 'Invalid token', 'ParseTokenMiddleware'));
    }
  }
}
