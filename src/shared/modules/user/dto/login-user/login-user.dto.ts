import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';
import { USER_CONFIG } from '../../../../constants';
import { LOGIN_USER_VALIDATOR_MESSAGES as messages } from './login-user.messages';

export class LoginUserDto {
  @IsEmail({}, { message: messages.email.invalidFormat })
  public email!: string;

  @IsString({ message: messages.password.invalidFormat })
  @MinLength(USER_CONFIG.password.min, { message: messages.password.minLength })
  @MaxLength(USER_CONFIG.password.max, { message: messages.password.maxLength })
  public password!: string;
}
