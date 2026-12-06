import { IAppConfig } from '../types';
import { RATING_CONFIG } from './rating';

export const COMMENT_CONFIG = {
  text: {
    min: 5,
    max: 1024,
  },
  rating: RATING_CONFIG,
} as const satisfies Record<string, IAppConfig>;
