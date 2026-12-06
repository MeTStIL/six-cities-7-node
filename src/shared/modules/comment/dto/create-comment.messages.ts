import { COMMENT_CONFIG } from '../../../constants';

export const CREATE_COMMENT_VALIDATOR_MESSAGES = {
  text: {
    invalidFormat: 'Text must be a non-empty string',
    minLength: `Minimum text length must be ${COMMENT_CONFIG.text.min}`,
    maxLength: `Maximum text length must be ${COMMENT_CONFIG.text.max}`,
  },
  rating: {
    invalidFormat: 'Rating must be an integer',
    minValue: `Minimum rating is ${COMMENT_CONFIG.rating.min}`,
    maxValue: `Maximum rating is ${COMMENT_CONFIG.rating.max}`,
  },
  authorId: {
    invalidId: 'authorId must be a valid MongoDB ObjectId',
  },
  offerId: {
    invalidId: 'offerId must be a valid MongoDB ObjectId',
  },
} as const;
