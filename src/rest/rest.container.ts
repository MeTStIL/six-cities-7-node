import { Container } from 'inversify';
import { RestApplication } from './rest.application';
import {
  AppExceptionFilter,
  Component,
  HttpErrorExceptionFilter,
  IConfig,
  IDatabaseClient,
  IExceptionFilter,
  ILogger,
  MongoDatabaseClient,
  PinoLogger,
  RestConfig,
  IRestSchema,
  ValidationExceptionFilter,
  PathTransformer,
} from '../shared';

export const createRestApplicationContainer = (): Container => {
  const restApplicationContainer = new Container();

  restApplicationContainer.bind<RestApplication>(Component.RestApplication).to(RestApplication).inSingletonScope();
  restApplicationContainer.bind<ILogger>(Component.Logger).to(PinoLogger).inSingletonScope();
  restApplicationContainer.bind<IConfig<IRestSchema>>(Component.Config).to(RestConfig).inSingletonScope();
  restApplicationContainer.bind<IDatabaseClient>(Component.DatabaseClient).to(MongoDatabaseClient).inSingletonScope();
  restApplicationContainer.bind<IExceptionFilter>(Component.ExceptionFilter).to(AppExceptionFilter).inSingletonScope();
  restApplicationContainer
    .bind<IExceptionFilter>(Component.HttpExceptionFilter)
    .to(HttpErrorExceptionFilter)
    .inSingletonScope();
  restApplicationContainer
    .bind<IExceptionFilter>(Component.ValidationExceptionFilter)
    .to(ValidationExceptionFilter)
    .inSingletonScope();
  restApplicationContainer.bind<PathTransformer>(Component.PathTransformer).to(PathTransformer).inSingletonScope();

  return restApplicationContainer;
};
