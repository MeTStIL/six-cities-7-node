import { TRequest, TRequestParams } from '../../../libs';
import { CreateCommentDto } from '../dto';
import { CommentRdo } from '../rdo/comment.rdo';

export type TCreateCommentRequest = TRequest<TRequestParams, CommentRdo, CreateCommentDto>;
