import { IsInt, IsMongoId, IsString, Matches, Max, MaxLength, Min, MinLength } from 'class-validator';
import { COMMENT_CONFIG } from '../../../constants';
import { TId } from '../../../types';
import { CREATE_COMMENT_VALIDATOR_MESSAGES as messages } from './create-comment.messages';

export class CreateCommentDto {
  @IsString({ message: messages.text.invalidFormat })
  @Matches(/\S/, { message: messages.text.invalidFormat })
  @MinLength(COMMENT_CONFIG.text.min, { message: messages.text.minLength })
  @MaxLength(COMMENT_CONFIG.text.max, { message: messages.text.maxLength })
  public text!: string;

  @IsInt({ message: messages.rating.invalidFormat })
  @Min(COMMENT_CONFIG.rating.min, { message: messages.rating.minValue })
  @Max(COMMENT_CONFIG.rating.max, { message: messages.rating.maxValue })
  public rating!: number;

  @IsMongoId({ message: messages.authorId.invalidId })
  public authorId!: TId;

  @IsMongoId({ message: messages.offerId.invalidId })
  public offerId!: TId;
}
