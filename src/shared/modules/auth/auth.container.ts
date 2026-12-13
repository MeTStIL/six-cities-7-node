import { Container } from 'inversify';
import { IAuthService } from './auth-service.interface';
import { Component } from '../../types';
import { DefaultAuthService } from './default-auth.service';
import { IExceptionFilter } from '../../libs';
import { AuthExceptionFilter } from './auth.exception-filter';

export const createAuthContainer = (): Container => {
  const authContainer = new Container();

  authContainer.bind<IAuthService>(Component.AuthService).to(DefaultAuthService).inSingletonScope();
  authContainer.bind<IExceptionFilter>(Component.AuthExceptionFilter).to(AuthExceptionFilter).inSingletonScope();

  return authContainer;
};
