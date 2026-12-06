import { AVAILABLE_USER_STATUSES, USER_CONFIG } from '../../../../constants';

export const CREATE_USER_VALIDATOR_MESSAGES = {
  name: {
    invalidFormat: 'Name must be a non-empty string',
    minLength: `Minimum name length must be ${USER_CONFIG.name.min}`,
    maxLength: `Maximum name length must be ${USER_CONFIG.name.max}`,
  },
  email: {
    invalidFormat: 'Email must be a valid address',
  },
  avatar: {
    invalidFormat: 'Avatar must be a valid .jpg or .png image path or URL',
  },
  type: {
    invalid: `User type must be one of ${AVAILABLE_USER_STATUSES.join(', ')}`,
  },
  password: {
    invalidFormat: 'Password must be a string',
    minLength: `Minimum password length must be ${USER_CONFIG.password.min}`,
    maxLength: `Maximum password length must be ${USER_CONFIG.password.max}`,
  },
} as const;
