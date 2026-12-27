import { inject, injectable } from 'inversify';
import {
  BaseController,
  DocumentExistMiddleware,
  HttpError,
  HttpMethod,
  type ILogger,
  type TResponse,
  ValidateAuthorMiddleware,
  ValidateDtoMiddleware,
  ValidateObjectIdMiddleware,
} from '../../libs';
import { Component } from '../../types';
import { StatusCodes } from 'http-status-codes';
import type { IOfferService } from './offer-service.interface';
import { fillDTO } from '../../helpers';
import { OfferRdo, ShortOfferRdo } from './rdo';
import { CreateOfferDto, UpdateOfferDto } from './dto';
import { isAvailableCity } from '../../guards';
import type { IUserService } from '../user';
import { CommentRdo, type ICommentService } from '../comment';
import {
  TCreateOfferRequest,
  TDeleteOfferRequest,
  TOfferCommentsRequest,
  TOfferDetailsRequest,
  TOfferListRequest,
  TPremiumOffersRequest,
  TUpdateOfferRequest,
} from './types';

@injectable()
export class OfferController extends BaseController {
  constructor(
    @inject(Component.Logger) protected readonly logger: ILogger,
    @inject(Component.OfferService) private readonly offerService: IOfferService,
    @inject(Component.UserService) private readonly userService: IUserService,
    @inject(Component.CommentService) private readonly commentService: ICommentService,
  ) {
    super(logger);

    this.logger.info('Register routes for OfferController...');

    this.addRoute({ path: '/', method: HttpMethod.Get, handler: this.index });
    this.addPrivateRoute({
      path: '/',
      method: HttpMethod.Post,
      middlewares: [new ValidateDtoMiddleware(CreateOfferDto)],
      handler: this.create,
    });
    this.addRoute({ path: '/premium/:city', method: HttpMethod.Get, handler: this.getPremium });
    this.addRoute({
      path: '/:offerId',
      method: HttpMethod.Get,
      middlewares: [
        new ValidateObjectIdMiddleware('offerId'),
        new DocumentExistMiddleware(this.offerService, 'Offer', 'offerId'),
      ],
      handler: this.show,
    });
    this.addPrivateRoute({
      path: '/:offerId',
      method: HttpMethod.Patch,
      middlewares: [
        new ValidateObjectIdMiddleware('offerId'),
        new ValidateDtoMiddleware(UpdateOfferDto),
        new DocumentExistMiddleware(this.offerService, 'Offer', 'offerId'),
        new ValidateAuthorMiddleware(this.offerService, 'offerId'),
      ],
      handler: this.update,
    });
    this.addPrivateRoute({
      path: '/:offerId',
      method: HttpMethod.Delete,
      middlewares: [
        new ValidateObjectIdMiddleware('offerId'),
        new DocumentExistMiddleware(this.offerService, 'Offer', 'offerId'),
        new ValidateAuthorMiddleware(this.offerService, 'offerId'),
      ],
      handler: this.delete,
    });
    this.addRoute({
      path: '/:offerId/comments',
      method: HttpMethod.Get,
      middlewares: [
        new ValidateObjectIdMiddleware('offerId'),
        new DocumentExistMiddleware(this.offerService, 'Offer', 'offerId'),
      ],
      handler: this.getComments,
    });
  }

  public async index(
    { query: { limit }, tokenPayload }: TOfferListRequest,
    res: TResponse<Array<ShortOfferRdo>>,
  ): Promise<void> {
    const count = typeof limit === 'string' ? Number(limit) : undefined;

    if (limit !== undefined && (count === undefined || !Number.isSafeInteger(count) || count < 1)) {
      throw new HttpError(StatusCodes.BAD_REQUEST, 'limit must be a positive integer.');
    }

    const [offers, favoriteIds] = await Promise.all([
      this.offerService.find(count),
      this.getFavoriteIds(tokenPayload?.id),
    ]);
    this.ok(res, OfferController.mapToShortRdo(offers, favoriteIds));
  }

  public async create({ body, tokenPayload }: TCreateOfferRequest, res: TResponse<OfferRdo>): Promise<void> {
    const offer = await this.offerService.create({ ...body, authorId: tokenPayload.id });
    await offer.populate('authorId');
    this.created(res, { ...fillDTO(OfferRdo, offer), isFavorite: false });
  }

  public async getPremium(
    { params, tokenPayload }: TPremiumOffersRequest,
    res: TResponse<Array<ShortOfferRdo>>,
  ): Promise<void> {
    if (!isAvailableCity(params.city)) {
      throw new HttpError(StatusCodes.BAD_REQUEST, 'Unknown city.');
    }

    const [offers, favoriteIds] = await Promise.all([
      this.offerService.findPremiumByCity(params.city),
      this.getFavoriteIds(tokenPayload?.id),
    ]);
    this.ok(res, OfferController.mapToShortRdo(offers, favoriteIds));
  }

  public async show({ params, tokenPayload }: TOfferDetailsRequest, res: TResponse<OfferRdo>): Promise<void> {
    const { offerId } = params;
    const [offer, favoriteIds] = await Promise.all([
      this.offerService.findById(offerId),
      this.getFavoriteIds(tokenPayload?.id),
    ]);

    if (!offer) {
      throw new HttpError(StatusCodes.NOT_FOUND, 'Offer was not found.');
    }

    this.ok(res, { ...fillDTO(OfferRdo, offer), isFavorite: favoriteIds.has(offer.id) });
  }

  public async update({ params, body, tokenPayload }: TUpdateOfferRequest, res: TResponse<OfferRdo>): Promise<void> {
    const { offerId } = params;
    const [offer, favoriteIds] = await Promise.all([
      this.offerService.updateById(offerId, body),
      this.getFavoriteIds(tokenPayload.id),
    ]);

    if (!offer) {
      throw new HttpError(StatusCodes.NOT_FOUND, 'Offer was not found.');
    }

    this.ok(res, { ...fillDTO(OfferRdo, offer), isFavorite: favoriteIds.has(offer.id) });
  }

  public async delete({ params }: TDeleteOfferRequest, res: TResponse<never>): Promise<void> {
    const { offerId } = params;

    await Promise.all([
      this.commentService.deleteByOfferId(offerId),
      this.userService.removeFromAllFavorites(offerId),
      this.offerService.deleteById(offerId),
    ]);

    this.noContent(res);
  }

  private async getFavoriteIds(userId?: string): Promise<Set<string>> {
    if (!userId) {
      return new Set();
    }

    const user = await this.userService.findById(userId);
    return new Set(user?.favorites.map(String));
  }

  private static mapToShortRdo(
    offers: Awaited<ReturnType<IOfferService['find']>>,
    favoriteIds: ReadonlySet<string>,
  ): Array<ShortOfferRdo> {
    return offers.map((offer) => ({
      ...fillDTO(ShortOfferRdo, offer),
      isFavorite: favoriteIds.has(offer.id),
    }));
  }

  public async getComments({ params }: TOfferCommentsRequest, res: TResponse<Array<CommentRdo>>): Promise<void> {
    const comments = await this.commentService.findByOfferId(params.offerId);

    this.ok(
      res,
      comments.map((comment) => fillDTO(CommentRdo, comment)),
    );
  }
}
