import { IAppConfig } from '../types';

export const LOCATION_CONFIG = {
  latitude: {
    min: -90,
    max: 90,
  },
  longitude: {
    min: -180,
    max: 180,
  },
} as const satisfies Record<string, IAppConfig>;
