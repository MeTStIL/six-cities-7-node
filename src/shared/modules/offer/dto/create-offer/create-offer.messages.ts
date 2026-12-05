import { AVAILABLE_AMENITIES, AVAILABLE_CITIES, AVAILABLE_HOUSING, OFFER_CONFIG } from '../../../../constants';

export const CREATE_OFFER_VALIDATOR_MESSAGES = {
  title: {
    invalidFormat: 'Title must be a string',
    minLength: `Minimum title length must be ${OFFER_CONFIG.title.min}`,
    maxLength: `Maximum title length must be ${OFFER_CONFIG.title.max}`,
  },
  description: {
    invalidFormat: 'Description must be a string',
    minLength: `Minimum description length must be ${OFFER_CONFIG.description.min}`,
    maxLength: `Maximum description length must be ${OFFER_CONFIG.description.max}`,
  },
  city: {
    invalid: `City must be one of ${AVAILABLE_CITIES.join(', ')}`,
  },
  previewImage: {
    invalidFormat: 'Preview image must be a non-empty image path or URL',
  },
  images: {
    invalidFormat: 'Images must be an array',
    invalidItem: 'Each image must be a non-empty image path or URL',
    minSize: `At least ${OFFER_CONFIG.images.min} images are required`,
    maxSize: `At most ${OFFER_CONFIG.images.max} images are allowed`,
  },
  isPremium: {
    invalidFormat: 'isPremium must be a boolean',
  },
  housingType: {
    invalid: `Housing type must be one of ${AVAILABLE_HOUSING.join(', ')}`,
  },
  rooms: {
    invalidFormat: 'Rooms must be an integer',
    minValue: `Minimum room count is ${OFFER_CONFIG.rooms.min}`,
    maxValue: `Maximum room count is ${OFFER_CONFIG.rooms.max}`,
  },
  maxGuests: {
    invalidFormat: 'maxGuests must be an integer',
    minValue: `Minimum guest count is ${OFFER_CONFIG.guests.min}`,
    maxValue: `Maximum guest count is ${OFFER_CONFIG.guests.max}`,
  },
  price: {
    invalidFormat: 'Price must be an integer',
    minValue: `Minimum price is ${OFFER_CONFIG.price.min}`,
    maxValue: `Maximum price is ${OFFER_CONFIG.price.max}`,
  },
  amenities: {
    invalidFormat: 'Amenities must be an array',
    empty: 'Select at least one amenity',
    duplicate: 'Amenities must be unique',
    invalidItem: `Each amenity must be one of ${AVAILABLE_AMENITIES.join(', ')}`,
  },
  authorId: {
    invalidId: 'authorId must be a valid MongoDB ObjectId',
  },
  location: {
    invalidFormat: 'Location must contain latitude and longitude',
    invalidLatitude: 'Latitude must be a number',
    invalidLongitude: 'Longitude must be a number',
  },
} as const;
