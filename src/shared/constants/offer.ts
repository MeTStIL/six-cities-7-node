import { IAppConfig } from '../types';
import { ROOMS_CONFIG } from './rooms';
import { GUESTS_CONFIG } from './guests';
import { PRICE_CONFIG } from './price';

export const OFFER_CONFIG = {
  title: {
    min: 10,
    max: 100,
  },
  description: {
    min: 20,
    max: 1024,
  },
  images: {
    min: 6,
    max: 6,
  },
  rating: {
    min: 1,
    max: 5,
  },
  rooms: ROOMS_CONFIG,
  guests: GUESTS_CONFIG,
  price: PRICE_CONFIG,
} satisfies Record<string, IAppConfig>;
