import type { TRequest, TRequestParams } from '../../libs';
import type { CreateUserDto, LoginUserDto } from './dto';
import type { AvatarRdo, UserRdo } from './rdo';

export type TUserIdParams = {
  userId: string;
};

export type TCreateUserRequest = TRequest<TRequestParams, UserRdo, CreateUserDto>;
export type TLoginUserRequest = TRequest<TRequestParams, never, LoginUserDto>;
export type TLogoutUserRequest = TRequest<TRequestParams, never>;
export type TUploadAvatarRequest = TRequest<TUserIdParams, AvatarRdo>;
