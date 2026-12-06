import type { TRequest, TRequestParams } from '../../../libs';
import type { CommentRdo } from '../../comment';
import type { OfferRdo, ShortOfferRdo } from '../rdo';
import type {
  CreateOfferDto,
  FavoriteQueryDto,
  OfferIdParamsDto,
  OfferListQueryDto,
  OfferViewerQueryDto,
  PremiumOfferParamsDto,
  UpdateOfferDto,
} from '../dto';

export type TOfferListRequest = TRequest<TRequestParams, Array<ShortOfferRdo>, unknown, OfferListQueryDto>;
export type TCreateOfferRequest = TRequest<TRequestParams, OfferRdo, CreateOfferDto>;
export type TPremiumOffersRequest = TRequest<PremiumOfferParamsDto, Array<ShortOfferRdo>, unknown, OfferViewerQueryDto>;
export type TOfferDetailsRequest = TRequest<OfferIdParamsDto, OfferRdo, unknown, OfferViewerQueryDto>;
export type TUpdateOfferRequest = TRequest<OfferIdParamsDto, OfferRdo, UpdateOfferDto, OfferViewerQueryDto>;
export type TDeleteOfferRequest = TRequest<OfferIdParamsDto, never>;

export type TOfferCommentsRequest = TRequest<OfferIdParamsDto, Array<CommentRdo>>;

export type TFavoriteListRequest = TRequest<TRequestParams, Array<ShortOfferRdo>, unknown, FavoriteQueryDto>;
export type TFavoriteOfferRequest = TRequest<OfferIdParamsDto, OfferRdo, unknown, FavoriteQueryDto>;
