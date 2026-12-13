import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  ArrayNotEmpty,
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsObject,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { AVAILABLE_AMENITIES, AVAILABLE_CITIES, AVAILABLE_HOUSING, OFFER_CONFIG } from '../../../../constants';
import type { TAmenity, TCity, THousing, TLocation } from '../../../../types';
import { OFFER_VALIDATOR_MESSAGES } from '../offer.messages';
import { LocationDto } from '../location';

export class CreateOfferDto {
  @IsString({ message: OFFER_VALIDATOR_MESSAGES.title.invalidFormat })
  @Matches(/\S/, { message: OFFER_VALIDATOR_MESSAGES.title.invalidFormat })
  @MinLength(OFFER_CONFIG.title.min, { message: OFFER_VALIDATOR_MESSAGES.title.minLength })
  @MaxLength(OFFER_CONFIG.title.max, { message: OFFER_VALIDATOR_MESSAGES.title.maxLength })
  public title!: string;

  @IsString({ message: OFFER_VALIDATOR_MESSAGES.description.invalidFormat })
  @Matches(/\S/, { message: OFFER_VALIDATOR_MESSAGES.description.invalidFormat })
  @MinLength(OFFER_CONFIG.description.min, { message: OFFER_VALIDATOR_MESSAGES.description.minLength })
  @MaxLength(OFFER_CONFIG.description.max, { message: OFFER_VALIDATOR_MESSAGES.description.maxLength })
  public description!: string;

  @IsIn(AVAILABLE_CITIES, { message: OFFER_VALIDATOR_MESSAGES.city.invalid })
  public city!: TCity;

  @IsString({ message: OFFER_VALIDATOR_MESSAGES.previewImage.invalidFormat })
  @Matches(/\S/, { message: OFFER_VALIDATOR_MESSAGES.previewImage.invalidFormat })
  public previewImage!: string;

  @IsArray({ message: OFFER_VALIDATOR_MESSAGES.images.invalidFormat })
  @ArrayMinSize(OFFER_CONFIG.images.min, { message: OFFER_VALIDATOR_MESSAGES.images.minSize })
  @ArrayMaxSize(OFFER_CONFIG.images.max, { message: OFFER_VALIDATOR_MESSAGES.images.maxSize })
  @IsString({ each: true, message: OFFER_VALIDATOR_MESSAGES.images.invalidItem })
  @Matches(/\S/, { each: true, message: OFFER_VALIDATOR_MESSAGES.images.invalidItem })
  public images!: Array<string>;

  @IsBoolean({ message: OFFER_VALIDATOR_MESSAGES.isPremium.invalidFormat })
  public isPremium!: boolean;

  @IsIn(AVAILABLE_HOUSING, { message: OFFER_VALIDATOR_MESSAGES.housingType.invalid })
  public housingType!: THousing;

  @IsInt({ message: OFFER_VALIDATOR_MESSAGES.rooms.invalidFormat })
  @Min(OFFER_CONFIG.rooms.min, { message: OFFER_VALIDATOR_MESSAGES.rooms.minValue })
  @Max(OFFER_CONFIG.rooms.max, { message: OFFER_VALIDATOR_MESSAGES.rooms.maxValue })
  public rooms!: number;

  @IsInt({ message: OFFER_VALIDATOR_MESSAGES.maxGuests.invalidFormat })
  @Min(OFFER_CONFIG.guests.min, { message: OFFER_VALIDATOR_MESSAGES.maxGuests.minValue })
  @Max(OFFER_CONFIG.guests.max, { message: OFFER_VALIDATOR_MESSAGES.maxGuests.maxValue })
  public maxGuests!: number;

  @IsInt({ message: OFFER_VALIDATOR_MESSAGES.price.invalidFormat })
  @Min(OFFER_CONFIG.price.min, { message: OFFER_VALIDATOR_MESSAGES.price.minValue })
  @Max(OFFER_CONFIG.price.max, { message: OFFER_VALIDATOR_MESSAGES.price.maxValue })
  public price!: number;

  @IsArray({ message: OFFER_VALIDATOR_MESSAGES.amenities.invalidFormat })
  @ArrayNotEmpty({ message: OFFER_VALIDATOR_MESSAGES.amenities.empty })
  @ArrayUnique({ message: OFFER_VALIDATOR_MESSAGES.amenities.duplicate })
  @IsIn(AVAILABLE_AMENITIES, { each: true, message: OFFER_VALIDATOR_MESSAGES.amenities.invalidItem })
  public amenities!: Array<TAmenity>;

  @IsObject({ message: OFFER_VALIDATOR_MESSAGES.location.invalidFormat })
  @ValidateNested({ message: OFFER_VALIDATOR_MESSAGES.location.invalidFormat })
  @Type(() => LocationDto)
  public location!: TLocation;
}
