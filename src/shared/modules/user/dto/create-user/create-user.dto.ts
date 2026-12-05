import { IsEmail, IsIn, IsString, Matches, MaxLength, MinLength, ValidateIf } from 'class-validator';
import { AVAILABLE_USER_STATUSES, USER_CONFIG } from '../../../../constants';
import type { TUser } from '../../../../types';
import { CREATE_USER_VALIDATOR_MESSAGES as messages } from './create-user.messages';

export class CreateUserDto {
  @IsString({ message: messages.name.invalidFormat })
  @Matches(/\S/, { message: messages.name.invalidFormat })
  @MinLength(USER_CONFIG.name.min, { message: messages.name.minLength })
  @MaxLength(USER_CONFIG.name.max, { message: messages.name.maxLength })
  public name!: string;

  @IsEmail({}, { message: messages.email.invalidFormat })
  public email!: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsString({ message: messages.avatar.invalidFormat })
  @Matches(/^\S*[^\s/\\]\.(jpg|png)$/i, { message: messages.avatar.invalidFormat })
  public avatar?: string;

  @IsIn(AVAILABLE_USER_STATUSES, { message: messages.type.invalid })
  public type!: TUser['type'];

  @IsString({ message: messages.password.invalidFormat })
  @MinLength(USER_CONFIG.password.min, { message: messages.password.minLength })
  @MaxLength(USER_CONFIG.password.max, { message: messages.password.maxLength })
  public password!: string;
}
