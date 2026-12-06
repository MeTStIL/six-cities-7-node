import { OFFER_CONFIG } from '../../../../constants';

export const OFFER_LOCATION_VALIDATOR_MESSAGES = {
  invalidFormat: 'Location must contain latitude and longitude',
  invalidLatitude: 'Latitude must be a number',
  minLatitude: `Minimum latitude is ${OFFER_CONFIG.latitude.min}`,
  maxLatitude: `Maximum latitude is ${OFFER_CONFIG.latitude.max}`,
  invalidLongitude: 'Longitude must be a number',
  minLongitude: `Minimum longitude is ${OFFER_CONFIG.longitude.min}`,
  maxLongitude: `Maximum longitude is ${OFFER_CONFIG.longitude.max}`,
} as const;
