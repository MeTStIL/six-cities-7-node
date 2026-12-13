import { inject, injectable } from 'inversify';
import { StatusCodes } from 'http-status-codes';
import { fillDTO } from '../../helpers';
import {
  BaseController,
  DocumentExistMiddleware,
  HttpError,
  HttpMethod,
  type ILogger,
  type TResponse,
  ValidateObjectIdMiddleware,
} from '../../libs';
import { Component } from '../../types';
import type { IUserService } from '../user';
import type { IOfferService } from './offer-service.interface';
import { OfferRdo, ShortOfferRdo } from './rdo';
import { TFavoriteListRequest, TFavoriteOfferRequest } from './types';

@injectable()
export class FavoriteController extends BaseController {
  constructor(
    @inject(Component.Logger) protected readonly logger: ILogger,
    @inject(Component.OfferService) private readonly offerService: IOfferService,
    @inject(Component.UserService) private readonly userService: IUserService,
  ) {
    super(logger);

    this.logger.info('Register routes for FavoriteController...');

    this.addPrivateRoute({ path: '/', method: HttpMethod.GET, handler: this.index });
    this.addPrivateRoute({
      path: '/:offerId',
      method: HttpMethod.POST,
      middlewares: [
        new ValidateObjectIdMiddleware('offerId'),
        new DocumentExistMiddleware(this.offerService, 'Offer', 'offerId'),
      ],
      handler: this.create,
    });
    this.addPrivateRoute({
      path: '/:offerId',
      method: HttpMethod.DELETE,
      middlewares: [
        new ValidateObjectIdMiddleware('offerId'),
        new DocumentExistMiddleware(this.offerService, 'Offer', 'offerId'),
      ],
      handler: this.delete,
    });
  }

  public async index({ tokenPayload }: TFavoriteListRequest, res: TResponse<Array<ShortOfferRdo>>): Promise<void> {
    const user = await this.userService.findById(tokenPayload.id);
    if (!user) {
      throw new HttpError(StatusCodes.UNAUTHORIZED, 'Unauthorized', 'FavoriteController');
    }

    const offers = await this.offerService.findManyByIds(user.favorites.map(String));
    this.ok(
      res,
      offers.map((offer) => ({ ...fillDTO(ShortOfferRdo, offer), isFavorite: true })),
    );
  }

  public create(req: TFavoriteOfferRequest, res: TResponse<OfferRdo>): Promise<void> {
    return this.updateFavorite(req, res, true);
  }

  public delete(req: TFavoriteOfferRequest, res: TResponse<OfferRdo>): Promise<void> {
    return this.updateFavorite(req, res, false);
  }

  private async updateFavorite(
    { params, tokenPayload }: TFavoriteOfferRequest,
    res: TResponse<OfferRdo>,
    isFavorite: boolean,
  ): Promise<void> {
    const { offerId } = params;
    const offer = await this.offerService.findById(offerId);

    if (!offer) {
      throw new HttpError(StatusCodes.NOT_FOUND, 'Offer was not found.');
    }

    const user = isFavorite
      ? await this.userService.addToFavorites(tokenPayload.id, offerId)
      : await this.userService.removeFromFavorites(tokenPayload.id, offerId);

    if (!user) {
      throw new HttpError(StatusCodes.UNAUTHORIZED, 'Unauthorized', 'FavoriteController');
    }

    this.ok(res, { ...fillDTO(OfferRdo, offer), isFavorite });
  }
}
