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
  IsMongoId,
  IsNumber,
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
import { CREATE_OFFER_VALIDATOR_MESSAGES as messages } from './create-offer.messages';

class CreateOfferLocationDto implements TLocation {
  @IsNumber({}, { message: messages.location.invalidLatitude })
  @Min(-90)
  @Max(90)
  public latitude!: number;

  @IsNumber({}, { message: messages.location.invalidLongitude })
  @Min(-180)
  @Max(180)
  public longitude!: number;
}

export class CreateOfferDto {
  @IsString({ message: messages.title.invalidFormat })
  @MinLength(OFFER_CONFIG.title.min, { message: messages.title.minLength })
  @MaxLength(OFFER_CONFIG.title.max, { message: messages.title.maxLength })
  public title!: string;

  @IsString({ message: messages.description.invalidFormat })
  @MinLength(OFFER_CONFIG.description.min, { message: messages.description.minLength })
  @MaxLength(OFFER_CONFIG.description.max, { message: messages.description.maxLength })
  public description!: string;

  @IsIn(AVAILABLE_CITIES, { message: messages.city.invalid })
  public city!: TCity;

  @Matches(/\S/, { message: messages.previewImage.invalidFormat })
  public previewImage!: string;

  @IsArray({ message: messages.images.invalidFormat })
  @ArrayMinSize(OFFER_CONFIG.images.min, { message: messages.images.minSize })
  @ArrayMaxSize(OFFER_CONFIG.images.max, { message: messages.images.maxSize })
  @Matches(/\S/, { each: true, message: messages.images.invalidItem })
  public images!: Array<string>;

  @IsBoolean({ message: messages.isPremium.invalidFormat })
  public isPremium!: boolean;

  @IsIn(AVAILABLE_HOUSING, { message: messages.housingType.invalid })
  public housingType!: THousing;

  @IsInt({ message: messages.rooms.invalidFormat })
  @Min(OFFER_CONFIG.rooms.min, { message: messages.rooms.minValue })
  @Max(OFFER_CONFIG.rooms.max, { message: messages.rooms.maxValue })
  public rooms!: number;

  @IsInt({ message: messages.maxGuests.invalidFormat })
  @Min(OFFER_CONFIG.guests.min, { message: messages.maxGuests.minValue })
  @Max(OFFER_CONFIG.guests.max, { message: messages.maxGuests.maxValue })
  public maxGuests!: number;

  @IsInt({ message: messages.price.invalidFormat })
  @Min(OFFER_CONFIG.price.min, { message: messages.price.minValue })
  @Max(OFFER_CONFIG.price.max, { message: messages.price.maxValue })
  public price!: number;

  @IsArray({ message: messages.amenities.invalidFormat })
  @ArrayNotEmpty({ message: messages.amenities.empty })
  @ArrayUnique({ message: messages.amenities.duplicate })
  @IsIn(AVAILABLE_AMENITIES, { each: true, message: messages.amenities.invalidItem })
  public amenities!: Array<TAmenity>;

  @IsMongoId({ message: messages.authorId.invalidId })
  public authorId!: string;

  @IsObject({ message: messages.location.invalidFormat })
  @ValidateNested({ message: messages.location.invalidFormat })
  @Type(() => CreateOfferLocationDto)
  public location!: TLocation;
}
