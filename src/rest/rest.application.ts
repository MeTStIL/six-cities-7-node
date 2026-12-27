import { inject, injectable } from 'inversify';
import {
  APP_ROUTES,
  Component,
  getMongoUri,
  HttpError,
  IConfig,
  IController,
  IDatabaseClient,
  IExceptionFilter,
  ILogger,
  TRequest,
  TResponse,
  IRestSchema,
  ParseTokenMiddleware,
  getFullServerPath,
} from '../shared';
import express, { Express, NextFunction } from 'express';
import { StatusCodes } from 'http-status-codes';
import cors from 'cors';

@injectable()
export class RestApplication {
  private server: Express;

  constructor(
    @inject(Component.Logger) private readonly logger: ILogger,
    @inject(Component.Config) private readonly config: IConfig<IRestSchema>,
    @inject(Component.DatabaseClient) private readonly databaseClient: IDatabaseClient,
    @inject(Component.OfferController) private readonly offerController: IController,
    @inject(Component.FavoriteController) private readonly favoriteController: IController,
    @inject(Component.UserController) private readonly userController: IController,
    @inject(Component.ExceptionFilter) private readonly appExceptionFilter: IExceptionFilter,
    @inject(Component.CommentController) private readonly commentController: IController,
    @inject(Component.AuthExceptionFilter) private readonly authExceptionFilter: IExceptionFilter,
    @inject(Component.HttpExceptionFilter) private readonly httpExceptionFilter: IExceptionFilter,
    @inject(Component.ValidationExceptionFilter) private readonly validationExceptionFilter: IExceptionFilter,
  ) {
    this.server = express();
  }

  private _getConfigField<T extends keyof IRestSchema>(key: T): IRestSchema[T] {
    return this.config.get(key);
  }

  private async _initDatabase() {
    const mongoUri = getMongoUri({
      username: this._getConfigField('DB_USER'),
      password: this._getConfigField('DB_PASSWORD'),
      host: this._getConfigField('DB_HOST'),
      port: this._getConfigField('DB_PORT'),
      dbName: this._getConfigField('DB_NAME'),
    });

    return this.databaseClient.connect(mongoUri);
  }

  private async _initMiddleware() {
    const authenticateMiddleware = new ParseTokenMiddleware(this.config.get('JWT_SECRET'));

    this.server.use(cors());
    this.server.use(express.json());

    this.server.use(APP_ROUTES.upload, express.static(this.config.get('UPLOAD_DIRECTORY')));
    this.server.use(APP_ROUTES.static, express.static(this.config.get('STATIC_DIRECTORY_PATH')));
    this.server.use(authenticateMiddleware.execute.bind(authenticateMiddleware));
  }

  private async _initExceptionFilters() {
    this.server.use((_req: TRequest, _res: TResponse, next: NextFunction) =>
      next(new HttpError(StatusCodes.NOT_FOUND, 'Route not found.')),
    );
    this.server.use(this.authExceptionFilter.catch.bind(this.authExceptionFilter));
    this.server.use(this.validationExceptionFilter.catch.bind(this.validationExceptionFilter));
    this.server.use(this.httpExceptionFilter.catch.bind(this.httpExceptionFilter));
    this.server.use(this.appExceptionFilter.catch.bind(this.appExceptionFilter));
  }

  private async _initControllers() {
    this.server.use(APP_ROUTES.offers, this.offerController.router);
    this.server.use(APP_ROUTES.users, this.userController.router);
    this.server.use(APP_ROUTES.favorites, this.favoriteController.router);
    this.server.use(APP_ROUTES.comments, this.commentController.router);
  }

  private async _initServer() {
    const port = this.config.get('PORT');

    this.server.listen(port);
  }

  public async init() {
    this.logger.info('Application initialization');
    this.logger.info(`Get value from env $PORT: ${this.config.get('PORT')}`);

    this.logger.info('Init database...');
    await this._initDatabase();
    this.logger.info('Init database completed');

    this.logger.info('Init app-level middleware...');
    await this._initMiddleware();
    this.logger.info('App-level middleware initialization completed');

    this.logger.info('Init controllers...');
    await this._initControllers();
    this.logger.info('Controller initialization completed');

    this.logger.info('Init exception filters...');
    await this._initExceptionFilters();
    this.logger.info('Exception filters initialization completed');

    this.logger.info('Try to init server...');
    await this._initServer();
    this.logger.info(`🚀 Server started on ${getFullServerPath(this.config.get('HOST'), this.config.get('PORT'))}`);
  }
}
