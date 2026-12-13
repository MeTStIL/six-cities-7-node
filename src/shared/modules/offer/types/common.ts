import type { TPrivateRequest, TRequest, TRequestParams } from '../../../libs';
import type { CommentRdo } from '../../comment';
import type { OfferRdo, ShortOfferRdo } from '../rdo';
import type {
  CreateOfferDto,
  OfferIdParamsDto,
  OfferListQueryDto,
  PremiumOfferParamsDto,
  UpdateOfferDto,
} from '../dto';

export type TOfferListRequest = TRequest<TRequestParams, Array<ShortOfferRdo>, unknown, OfferListQueryDto>;
export type TCreateOfferRequest = TPrivateRequest<TRequestParams, OfferRdo, CreateOfferDto>;
export type TPremiumOffersRequest = TRequest<PremiumOfferParamsDto, Array<ShortOfferRdo>>;
export type TOfferDetailsRequest = TRequest<OfferIdParamsDto, OfferRdo>;
export type TUpdateOfferRequest = TPrivateRequest<OfferIdParamsDto, OfferRdo, UpdateOfferDto>;
export type TDeleteOfferRequest = TPrivateRequest<OfferIdParamsDto, never>;

export type TOfferCommentsRequest = TRequest<OfferIdParamsDto, Array<CommentRdo>>;

export type TFavoriteListRequest = TPrivateRequest<TRequestParams, Array<ShortOfferRdo>>;
export type TFavoriteOfferRequest = TPrivateRequest<OfferIdParamsDto, OfferRdo>;
