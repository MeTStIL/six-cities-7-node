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
  ValidateIf,
  ValidateNested,
} from 'class-validator';
import { AVAILABLE_AMENITIES, AVAILABLE_CITIES, AVAILABLE_HOUSING, OFFER_CONFIG } from '../../../../constants';
import type { TAmenity, TCity, THousing, TLocation } from '../../../../types';
import { UPDATE_OFFER_VALIDATOR_MESSAGES as messages } from './update-offer.messages';
import { LocationDto } from '../location';

export class UpdateOfferDto {
  @ValidateIf((_, value) => value !== undefined)
  @IsString({ message: messages.title.invalidFormat })
  @Matches(/\S/, { message: messages.title.invalidFormat })
  @MinLength(OFFER_CONFIG.title.min, { message: messages.title.minLength })
  @MaxLength(OFFER_CONFIG.title.max, { message: messages.title.maxLength })
  public title?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsString({ message: messages.description.invalidFormat })
  @Matches(/\S/, { message: messages.description.invalidFormat })
  @MinLength(OFFER_CONFIG.description.min, { message: messages.description.minLength })
  @MaxLength(OFFER_CONFIG.description.max, { message: messages.description.maxLength })
  public description?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsIn(AVAILABLE_CITIES, { message: messages.city.invalid })
  public city?: TCity;

  @ValidateIf((_, value) => value !== undefined)
  @IsString({ message: messages.previewImage.invalidFormat })
  @Matches(/\S/, { message: messages.previewImage.invalidFormat })
  public previewImage?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsArray({ message: messages.images.invalidFormat })
  @ArrayMinSize(OFFER_CONFIG.images.min, { message: messages.images.minSize })
  @ArrayMaxSize(OFFER_CONFIG.images.max, { message: messages.images.maxSize })
  @IsString({ each: true, message: messages.images.invalidItem })
  @Matches(/\S/, { each: true, message: messages.images.invalidItem })
  public images?: Array<string>;

  @ValidateIf((_, value) => value !== undefined)
  @IsBoolean({ message: messages.isPremium.invalidFormat })
  public isPremium?: boolean;

  @ValidateIf((_, value) => value !== undefined)
  @IsIn(AVAILABLE_HOUSING, { message: messages.housingType.invalid })
  public housingType?: THousing;

  @ValidateIf((_, value) => value !== undefined)
  @IsInt({ message: messages.rooms.invalidFormat })
  @Min(OFFER_CONFIG.rooms.min, { message: messages.rooms.minValue })
  @Max(OFFER_CONFIG.rooms.max, { message: messages.rooms.maxValue })
  public rooms?: number;

  @ValidateIf((_, value) => value !== undefined)
  @IsInt({ message: messages.maxGuests.invalidFormat })
  @Min(OFFER_CONFIG.guests.min, { message: messages.maxGuests.minValue })
  @Max(OFFER_CONFIG.guests.max, { message: messages.maxGuests.maxValue })
  public maxGuests?: number;

  @ValidateIf((_, value) => value !== undefined)
  @IsInt({ message: messages.price.invalidFormat })
  @Min(OFFER_CONFIG.price.min, { message: messages.price.minValue })
  @Max(OFFER_CONFIG.price.max, { message: messages.price.maxValue })
  public price?: number;

  @ValidateIf((_, value) => value !== undefined)
  @IsArray({ message: messages.amenities.invalidFormat })
  @ArrayNotEmpty({ message: messages.amenities.empty })
  @ArrayUnique({ message: messages.amenities.duplicate })
  @IsIn(AVAILABLE_AMENITIES, { each: true, message: messages.amenities.invalidItem })
  public amenities?: Array<TAmenity>;

  @ValidateIf((_, value) => value !== undefined)
  @IsObject({ message: messages.location.invalidFormat })
  @ValidateNested({ message: messages.location.invalidFormat })
  @Type(() => LocationDto)
  public location?: TLocation;
}
