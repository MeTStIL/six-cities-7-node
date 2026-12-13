import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';
import { USER_CONFIG } from '../../../../constants';
import { LOGIN_USER_VALIDATOR_MESSAGES } from './login-user.messages';

export class LoginUserDto {
  @IsEmail({}, { message: LOGIN_USER_VALIDATOR_MESSAGES.email.invalidFormat })
  public email!: string;

  @IsString({ message: LOGIN_USER_VALIDATOR_MESSAGES.password.invalidFormat })
  @MinLength(USER_CONFIG.password.min, { message: LOGIN_USER_VALIDATOR_MESSAGES.password.minLength })
  @MaxLength(USER_CONFIG.password.max, { message: LOGIN_USER_VALIDATOR_MESSAGES.password.maxLength })
  public password!: string;
}
