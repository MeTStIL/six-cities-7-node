import { IAppConfig } from '../types';
import { ROOMS_CONFIG } from './rooms';
import { GUESTS_CONFIG } from './guests';
import { PRICE_CONFIG } from './price';
import { RATING_CONFIG } from './rating';
import { LOCATION_CONFIG } from './location';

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
  rating: RATING_CONFIG,
  rooms: ROOMS_CONFIG,
  guests: GUESTS_CONFIG,
  price: PRICE_CONFIG,
  latitude: LOCATION_CONFIG.latitude,
  longitude: LOCATION_CONFIG.longitude,
} satisfies Record<string, IAppConfig>;
