import type { TLocation } from '../../../../types';
import { IsNumber, Max, Min } from 'class-validator';
import { OFFER_CONFIG } from '../../../../constants';
import { OFFER_LOCATION_VALIDATOR_MESSAGES } from './location.messages';

export class LocationDto implements TLocation {
  @IsNumber({}, { message: OFFER_LOCATION_VALIDATOR_MESSAGES.invalidLatitude })
  @Min(OFFER_CONFIG.latitude.min, { message: OFFER_LOCATION_VALIDATOR_MESSAGES.minLatitude })
  @Max(OFFER_CONFIG.latitude.max, { message: OFFER_LOCATION_VALIDATOR_MESSAGES.maxLatitude })
  public latitude!: number;

  @IsNumber({}, { message: OFFER_LOCATION_VALIDATOR_MESSAGES.invalidLongitude })
  @Min(OFFER_CONFIG.longitude.min, { message: OFFER_LOCATION_VALIDATOR_MESSAGES.minLongitude })
  @Max(OFFER_CONFIG.longitude.max, { message: OFFER_LOCATION_VALIDATOR_MESSAGES.maxLongitude })
  public longitude!: number;
}
