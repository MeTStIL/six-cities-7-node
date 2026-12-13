import type { TTokenPayload } from '../../../modules';
import type { IMiddleware } from './middleware.interface';
import type { NextFunction } from 'express';
import type { TRequest, TResponse } from '../types';
import { jwtVerify } from 'jose';
import { createSecretKey } from 'node:crypto';
import { isObjectIdOrHexString } from 'mongoose';
import { HttpError } from '../errors';
import { StatusCodes } from 'http-status-codes';

const AUTHORIZATION_SPLIT_SYMBOL = ' ';
const BEARER_SCHEME = 'bearer';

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

    const parts = authorizationHeader.trim().split(AUTHORIZATION_SPLIT_SYMBOL);
    const [scheme, token] = parts;

    if (parts.length !== 2 || scheme.toLowerCase() !== BEARER_SCHEME || !token) {
      return next(new HttpError(StatusCodes.UNAUTHORIZED, 'Invalid token', 'ParseTokenMiddleware'));
    }

    try {
      const { payload } = await jwtVerify(token, createSecretKey(this.jwtSecret, 'utf-8'));

      if (isTokenPayload(payload)) {
        req.tokenPayload = { id: payload.id, email: payload.email };
        return next();
      }

      return next(new HttpError(StatusCodes.UNAUTHORIZED, 'Invalid token', 'ParseTokenMiddleware'));
    } catch {
      return next(new HttpError(StatusCodes.UNAUTHORIZED, 'Invalid token', 'ParseTokenMiddleware'));
    }
  }
}
