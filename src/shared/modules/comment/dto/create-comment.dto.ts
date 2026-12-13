import { IsInt, IsMongoId, IsString, Matches, Max, MaxLength, Min, MinLength } from 'class-validator';
import { COMMENT_CONFIG } from '../../../constants';
import { TId } from '../../../types';
import { CREATE_COMMENT_VALIDATOR_MESSAGES } from './create-comment.messages';

export class CreateCommentDto {
  @IsString({ message: CREATE_COMMENT_VALIDATOR_MESSAGES.text.invalidFormat })
  @Matches(/\S/, { message: CREATE_COMMENT_VALIDATOR_MESSAGES.text.invalidFormat })
  @MinLength(COMMENT_CONFIG.text.min, { message: CREATE_COMMENT_VALIDATOR_MESSAGES.text.minLength })
  @MaxLength(COMMENT_CONFIG.text.max, { message: CREATE_COMMENT_VALIDATOR_MESSAGES.text.maxLength })
  public text!: string;

  @IsInt({ message: CREATE_COMMENT_VALIDATOR_MESSAGES.rating.invalidFormat })
  @Min(COMMENT_CONFIG.rating.min, { message: CREATE_COMMENT_VALIDATOR_MESSAGES.rating.minValue })
  @Max(COMMENT_CONFIG.rating.max, { message: CREATE_COMMENT_VALIDATOR_MESSAGES.rating.maxValue })
  public rating!: number;

  @IsMongoId({ message: CREATE_COMMENT_VALIDATOR_MESSAGES.offerId.invalidId })
  public offerId!: TId;
}
