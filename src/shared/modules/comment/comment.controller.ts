import { inject, injectable } from 'inversify';
import { BaseController, HttpError, HttpMethod, ILogger, type TResponse, ValidateDtoMiddleware } from '../../libs';
import { Component } from '../../types';
import { ICommentService } from './comment-service.interface';
import { IOfferService } from '../offer';
import { TCreateCommentRequest } from './types';
import { StatusCodes } from 'http-status-codes';
import { fillDTO } from '../../helpers';
import { CommentRdo } from './rdo';
import { CreateCommentDto } from './dto';

@injectable()
export class CommentController extends BaseController {
  constructor(
    @inject(Component.Logger) protected readonly logger: ILogger,
    @inject(Component.CommentService) private readonly commentService: ICommentService,
    @inject(Component.OfferService) private readonly offerService: IOfferService,
  ) {
    super(logger);

    this.logger.info('Register routes for CommentController...');

    this.addPrivateRoute({
      path: '/',
      method: HttpMethod.Post,
      middlewares: [new ValidateDtoMiddleware(CreateCommentDto)],
      handler: this.create,
    });
  }

  public async create({ body, tokenPayload }: TCreateCommentRequest, res: TResponse<CommentRdo>): Promise<void> {
    if (!(await this.offerService.exist(body.offerId))) {
      throw new HttpError(StatusCodes.NOT_FOUND, `Offer with id ${body.offerId} not found.`, 'CommentController');
    }

    const comment = await this.commentService.create({ ...body, authorId: tokenPayload.id });

    this.created(res, fillDTO(CommentRdo, comment));
  }
}
