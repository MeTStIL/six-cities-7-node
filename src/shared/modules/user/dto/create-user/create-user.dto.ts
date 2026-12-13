import { IsEmail, IsIn, IsString, Matches, MaxLength, MinLength, ValidateIf } from 'class-validator';
import { AVAILABLE_USER_STATUSES, USER_CONFIG } from '../../../../constants';
import type { TUser } from '../../../../types';
import { CREATE_USER_VALIDATOR_MESSAGES } from './create-user.messages';

export class CreateUserDto {
  @IsString({ message: CREATE_USER_VALIDATOR_MESSAGES.name.invalidFormat })
  @Matches(/\S/, { message: CREATE_USER_VALIDATOR_MESSAGES.name.invalidFormat })
  @MinLength(USER_CONFIG.name.min, { message: CREATE_USER_VALIDATOR_MESSAGES.name.minLength })
  @MaxLength(USER_CONFIG.name.max, { message: CREATE_USER_VALIDATOR_MESSAGES.name.maxLength })
  public name!: string;

  @IsEmail({}, { message: CREATE_USER_VALIDATOR_MESSAGES.email.invalidFormat })
  public email!: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsString({ message: CREATE_USER_VALIDATOR_MESSAGES.avatar.invalidFormat })
  @Matches(/^\S*[^\s/\\]\.(jpg|png)$/i, { message: CREATE_USER_VALIDATOR_MESSAGES.avatar.invalidFormat })
  public avatar?: string;

  @IsIn(AVAILABLE_USER_STATUSES, { message: CREATE_USER_VALIDATOR_MESSAGES.type.invalid })
  public type!: TUser['type'];

  @IsString({ message: CREATE_USER_VALIDATOR_MESSAGES.password.invalidFormat })
  @MinLength(USER_CONFIG.password.min, { message: CREATE_USER_VALIDATOR_MESSAGES.password.minLength })
  @MaxLength(USER_CONFIG.password.max, { message: CREATE_USER_VALIDATOR_MESSAGES.password.maxLength })
  public password!: string;
}
