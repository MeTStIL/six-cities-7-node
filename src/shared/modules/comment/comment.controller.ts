import { inject, injectable } from 'inversify';
import { BaseController, HttpError, HttpMethod, ILogger } from '../../libs';
import { Component } from '../../types';
import { ICommentService } from './comment-service.interface';
import { IOfferService } from '../offer';
import { TCreateCommentRequest } from './types';
import { Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { fillDTO } from '../../helpers';
import { CommentRdo } from './rdo/comment.rdo';

@injectable()
export class CommentController extends BaseController {
  constructor(
    @inject(Component.Logger) protected readonly logger: ILogger,
    @inject(Component.CommentService) private readonly commentService: ICommentService,
    @inject(Component.OfferService) private readonly offerService: IOfferService,
  ) {
    super(logger);

    this.logger.info('Register routes for CommentController...');

    this.addRoute({ path: '/', method: HttpMethod.POST, handler: this.create });
  }

  public async create({ body }: TCreateCommentRequest, res: Response): Promise<void> {
    if (!(await this.offerService.exists(body.offerId))) {
      throw new HttpError(StatusCodes.NOT_FOUND, `Offer with id ${body.offerId} not found.`, 'CommentController');
    }

    const comment = await this.commentService.create(body);
    await this.offerService.incCommentCountAndRating(body.offerId, body.rating);

    this.created(res, fillDTO(CommentRdo, comment));
  }
}
