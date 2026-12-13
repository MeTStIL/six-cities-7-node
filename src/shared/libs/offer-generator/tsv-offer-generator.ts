import { IOfferGenerator } from './offer-generator.interface';
import { IMockServerData, TRentalOffer } from '../../types';
import {
  getRandomInteger,
  getRandomCity,
  getRandomElement,
  getRandomValue,
  getRandomHousing,
  getRandomItems,
  getRandomBoolean,
} from '../../helpers';
import dayjs from 'dayjs';
import {
  AVAILABLE_AMENITIES,
  AVAILABLE_USER_STATUSES,
  CITIES_LOCATION_CONFIG,
  GUESTS_CONFIG,
  PRICE_CONFIG,
  RATING_CONFIG,
  ROOMS_CONFIG,
  SUB_FIELD_SEPARATOR,
  TABULATION_SYMBOL,
} from '../../constants';

const CONFIG = {
  firstWeekDay: 1,
  lastWeekDay: 7,
  minCommentsCount: 0,
  maxCommentsCount: 100,
  ratingDecimalPlaces: 1,
} as const;

export class TsvOfferGenerator implements IOfferGenerator {
  constructor(private readonly mockData: IMockServerData) {}

  private static serialize(offer: TRentalOffer): string {
    const {
      title,
      description,
      postDate,
      city,
      previewImage,
      images,
      isPremium,
      isFavorite,
      rating,
      housingType,
      rooms,
      maxGuests,
      price,
      amenities,
      author,
      commentsCount,
      location,
    } = offer;

    return [
      title,
      description,
      postDate.toISOString(),
      city,
      previewImage,
      images.join(SUB_FIELD_SEPARATOR),
      isPremium,
      isFavorite,
      rating,
      housingType,
      rooms,
      maxGuests,
      price,
      amenities.join(SUB_FIELD_SEPARATOR),
      author.name,
      author.email,
      author.avatar,
      author.type,
      commentsCount,
      location.latitude,
      location.longitude,
    ].join(TABULATION_SYMBOL);
  }

  public generate(): string {
    const city = getRandomCity();

    const offer: TRentalOffer = {
      title: getRandomElement(this.mockData.titles),
      description: getRandomElement(this.mockData.descriptions),
      postDate: dayjs().subtract(getRandomInteger(CONFIG.firstWeekDay, CONFIG.lastWeekDay), 'day').toDate(),
      city,
      previewImage: getRandomElement(this.mockData.previewImages),
      images: getRandomElement(this.mockData.images).split(SUB_FIELD_SEPARATOR),
      isPremium: getRandomBoolean(),
      isFavorite: getRandomBoolean(),
      rating: getRandomValue(RATING_CONFIG.min, RATING_CONFIG.max, CONFIG.ratingDecimalPlaces),
      housingType: getRandomHousing(),
      rooms: getRandomInteger(ROOMS_CONFIG.min, ROOMS_CONFIG.max),
      maxGuests: getRandomInteger(GUESTS_CONFIG.min, GUESTS_CONFIG.max),
      price: getRandomValue(PRICE_CONFIG.min, PRICE_CONFIG.max),
      amenities: getRandomItems(AVAILABLE_AMENITIES),
      author: {
        name: getRandomElement(this.mockData.authors),
        email: getRandomElement(this.mockData.emails),
        avatar: getRandomElement(this.mockData.avatars),
        type: getRandomElement(AVAILABLE_USER_STATUSES),
      },
      commentsCount: getRandomInteger(CONFIG.minCommentsCount, CONFIG.maxCommentsCount),
      location: CITIES_LOCATION_CONFIG[city],
    };

    return TsvOfferGenerator.serialize(offer);
  }
}
