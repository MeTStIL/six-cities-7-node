import { USER_CONFIG } from '../../../../constants';

export const LOGIN_USER_VALIDATOR_MESSAGES = {
  email: {
    invalidFormat: 'Email must be a valid address',
  },
  password: {
    invalidFormat: 'Password must be a string',
    minLength: `Minimum password length must be ${USER_CONFIG.password.min}`,
    maxLength: `Maximum password length must be ${USER_CONFIG.password.max}`,
  },
} as const;
