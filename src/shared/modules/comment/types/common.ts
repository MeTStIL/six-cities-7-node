import { TPrivateRequest, TRequestParams } from '../../../libs';
import { CreateCommentDto } from '../dto';
import { CommentRdo } from '../rdo/comment.rdo';

export type TCreateCommentRequest = TPrivateRequest<TRequestParams, CommentRdo, CreateCommentDto>;
