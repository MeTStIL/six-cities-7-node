import { inject, injectable } from 'inversify';
import type { IController } from './controller.interface';
import type { ILogger } from '../../logger';
import asyncHandler from 'express-async-handler';
import type { IPrivateRoute, IRoute, TResponse } from '../types';
import { Router } from 'express';
import { StatusCodes } from 'http-status-codes';
import { PrivateRouteMiddleware } from '../middleware';
import { Component } from '../../../types';
import { PathTransformer } from '../transform';

const DEFAULT_CONTENT_TYPE = 'application/json';

@injectable()
export abstract class BaseController implements IController {
  private readonly _router: Router;

  @inject(Component.PathTransformer)
  private pathTransformer!: PathTransformer;

  constructor(protected readonly logger: ILogger) {
    this._router = Router();
  }

  get router() {
    return this._router;
  }

  public addRoute<P, R, B, Q>(route: IRoute<P, R, B, Q>): void {
    const expressRoute = this._router.route(route.path);
    const middlewares = (route.middlewares ?? []).map((middleware) =>
      asyncHandler(middleware.execute.bind(middleware)),
    );
    const handler = asyncHandler(route.handler.bind(this));

    if (middlewares.length > 0) {
      expressRoute[route.method](...middlewares);
    }
    expressRoute[route.method](handler);
    this.logger.info(`Route registered: ${route.method.toUpperCase()} ${route.path}`);
  }

  public addPrivateRoute<P, R, B, Q>(route: IPrivateRoute<P, R, B, Q>): void {
    this.addRoute({
      ...route,
      middlewares: [new PrivateRouteMiddleware(), ...(route.middlewares ?? [])],
      handler: route.handler as IRoute<P, R, B, Q>['handler'],
    });
  }

  public send<T>(res: TResponse<T>, statusCode: number, data: T): void {
    const modifiedData = this.pathTransformer.execute(data);
    res.type(DEFAULT_CONTENT_TYPE).status(statusCode).json(modifiedData);
  }

  public created<T>(res: TResponse<T>, data: T): void {
    this.send(res, StatusCodes.CREATED, data);
  }

  public noContent(res: TResponse<never>): void {
    res.status(StatusCodes.NO_CONTENT).end();
  }

  public ok<T>(res: TResponse<T>, data: T): void {
    this.send(res, StatusCodes.OK, data);
  }
}
