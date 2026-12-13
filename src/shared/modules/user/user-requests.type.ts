import type { TPrivateRequest, TRequest, TRequestParams } from '../../libs';
import type { CreateUserDto, LoginUserDto } from './dto';
import type { AvatarRdo, LoggedUserRdo, UserRdo } from './rdo';

export type TCreateUserRequest = TRequest<TRequestParams, UserRdo, CreateUserDto>;
export type TLoginUserRequest = TRequest<TRequestParams, LoggedUserRdo, LoginUserDto>;
export type TCheckUserRequest = TPrivateRequest<TRequestParams, UserRdo>;
export type TLogoutUserRequest = TPrivateRequest<TRequestParams, never>;
export type TUploadAvatarRequest = TPrivateRequest<TRequestParams, AvatarRdo>;
