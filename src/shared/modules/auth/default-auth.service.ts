import { IAuthService } from './auth-service.interface';
import { inject, injectable } from 'inversify';
import { Component } from '../../types';
import { IConfig, ILogger, IRestSchema } from '../../libs';
import { IUserService, LoginUserDto, UserEntity } from '../user';
import * as crypto from 'node:crypto';
import { TTokenPayload } from './types';
import { JWT_ALGORITHM, JWT_EXPIRED } from './auth.constants';
import { SignJWT } from 'jose';
import { UserNotFoundException, UserPasswordIncorrectException } from './exceptions';

@injectable()
export class DefaultAuthService implements IAuthService {
  constructor(
    @inject(Component.Logger) private readonly logger: ILogger,
    @inject(Component.UserService) private readonly userService: IUserService,
    @inject(Component.Config) private readonly config: IConfig<IRestSchema>,
  ) {}

  public async authenticate(user: UserEntity): Promise<string> {
    const jwtSecret = this.config.get('JWT_SECRET');
    const secretKey = crypto.createSecretKey(jwtSecret, 'utf-8');

    const tokenPayload: TTokenPayload = {
      id: user.id,
      email: user.email,
    };

    this.logger.info(`Create token for ${user.email}`);

    return new SignJWT(tokenPayload)
      .setProtectedHeader({ alg: JWT_ALGORITHM })
      .setIssuedAt()
      .setExpirationTime(JWT_EXPIRED)
      .sign(secretKey);
  }

  public async verify(dto: LoginUserDto): Promise<UserEntity> {
    const user = await this.userService.findByEmail(dto.email);

    if (!user) {
      this.logger.warn(`User with ${dto.email} not found`);
      throw new UserNotFoundException();
    }

    if (!user.verifyPassword(dto.password, this.config.get('SALT'))) {
      this.logger.warn(`Incorrect password for ${dto.email}`);
      throw new UserPasswordIncorrectException();
    }

    return user;
  }
}
