import { inject, injectable } from 'inversify';
import { BaseController, HttpError, HttpMethod, ILogger, type TResponse, ValidateDtoMiddleware } from '../../libs';
import { Component } from '../../types';
import { ICommentService } from './comment-service.interface';
import { IOfferService } from '../offer';
import { type IUserService } from '../user';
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
    @inject(Component.UserService) private readonly userService: IUserService,
  ) {
    super(logger);

    this.logger.info('Register routes for CommentController...');

    this.addRoute({
      path: '/',
      method: HttpMethod.POST,
      middlewares: [new ValidateDtoMiddleware(CreateCommentDto)],
      handler: this.create,
    });
  }

  public async create({ body }: TCreateCommentRequest, res: TResponse<CommentRdo>): Promise<void> {
    if (!(await this.offerService.exists(body.offerId))) {
      throw new HttpError(StatusCodes.NOT_FOUND, `Offer with id ${body.offerId} not found.`, 'CommentController');
    }

    if (!(await this.userService.findById(body.authorId))) {
      throw new HttpError(StatusCodes.BAD_REQUEST, 'Comment author was not found.');
    }

    const comment = await this.commentService.create(body);

    this.created(res, fillDTO(CommentRdo, comment));
  }
}
