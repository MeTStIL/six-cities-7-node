import { inject, injectable } from 'inversify';
import {
  BaseController,
  HttpError,
  HttpMethod,
  type IConfig,
  type ILogger,
  type TResponse,
  type IRestSchema,
  UploadFileMiddleware,
  ValidateDtoMiddleware,
} from '../../libs';
import { APP_ROUTES } from '../../constants';
import { Component } from '../../types';
import type { IUserService } from './user-service.interface';
import type {
  TCheckUserRequest,
  TCreateUserRequest,
  TLoginUserRequest,
  TLogoutUserRequest,
  TUploadAvatarRequest,
} from './user-requests.type';
import { StatusCodes } from 'http-status-codes';
import { fillDTO } from '../../helpers';
import { AvatarRdo, LoggedUserRdo, UserRdo } from './rdo';
import { CreateUserDto, LoginUserDto } from './dto';
import { IAuthService } from '../auth';

@injectable()
export class UserController extends BaseController {
  constructor(
    @inject(Component.Logger) protected readonly logger: ILogger,
    @inject(Component.UserService) private readonly userService: IUserService,
    @inject(Component.Config) private readonly configService: IConfig<IRestSchema>,
    @inject(Component.AuthService) private readonly authService: IAuthService,
  ) {
    super(logger);

    this.logger.info('Register routes for UserController...');

    this.addRoute({
      path: '/register',
      method: HttpMethod.POST,
      middlewares: [new ValidateDtoMiddleware(CreateUserDto)],
      handler: this.create,
    });
    this.addRoute({
      path: '/login',
      method: HttpMethod.POST,
      middlewares: [new ValidateDtoMiddleware(LoginUserDto)],
      handler: this.login,
    });
    this.addPrivateRoute({ path: '/check', method: HttpMethod.GET, handler: this.checkAuthenticate });
    this.addPrivateRoute({ path: '/logout', method: HttpMethod.DELETE, handler: this.logout });
    this.addPrivateRoute({
      path: '/avatar',
      method: HttpMethod.POST,
      middlewares: [new UploadFileMiddleware(this.configService.get('UPLOAD_DIRECTORY'), 'avatar')],
      handler: this.uploadAvatar,
    });
  }

  public async create({ body, tokenPayload }: TCreateUserRequest, res: TResponse<UserRdo>): Promise<void> {
    if (tokenPayload) {
      throw new HttpError(StatusCodes.FORBIDDEN, 'Only anonymous clients can register a new user.');
    }

    if (await this.userService.findByEmail(body.email)) {
      throw new HttpError(StatusCodes.CONFLICT, 'A user with this email already exists.');
    }

    const result = await this.userService.create(body, this.configService.get('SALT'));
    this.created(res, fillDTO(UserRdo, result));
  }

  public async login({ body }: TLoginUserRequest, res: TResponse<LoggedUserRdo>): Promise<void> {
    const user = await this.authService.verify(body);
    const token = await this.authService.authenticate(user);
    const responseData = fillDTO(LoggedUserRdo, { token, email: user.email });

    this.ok(res, responseData);
  }

  public async checkAuthenticate({ tokenPayload }: TCheckUserRequest, res: TResponse<UserRdo>): Promise<void> {
    const user = await this.userService.findById(tokenPayload.id);

    if (!user) {
      throw new HttpError(StatusCodes.UNAUTHORIZED, 'Unauthorized', 'UserController');
    }

    this.ok(res, fillDTO(UserRdo, user));
  }

  public logout(_req: TLogoutUserRequest, res: TResponse<never>): void {
    this.noContent(res);
  }

  public async uploadAvatar({ tokenPayload, file }: TUploadAvatarRequest, res: TResponse<AvatarRdo>): Promise<void> {
    if (!file) {
      throw new HttpError(StatusCodes.BAD_REQUEST, 'Avatar file is required.', 'UserController');
    }

    const avatarPath = `${APP_ROUTES.upload}/${file.filename}`;
    const updatedUser = await this.userService.updateAvatar(tokenPayload.id, avatarPath);

    if (!updatedUser) {
      throw new HttpError(StatusCodes.UNAUTHORIZED, 'Unauthorized', 'UserController');
    }

    this.ok(res, fillDTO(AvatarRdo, { avatar: avatarPath }));
  }
}
