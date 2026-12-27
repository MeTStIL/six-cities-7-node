export const APP_ROUTES = {
  offers: '/offers',
  users: '/users',
  favorites: '/favorites',
  comments: '/comments',
  upload: '/upload',
  static: '/static',
} as const;

export const ALLOWED_MIME_TYPES: ReadonlyArray<string> = ['image/jpeg', 'image/png'];

export const MAX_UPLOAD_FILE_SIZE_BYTES = 5 * 1024 * 1024;

export const SUB_FIELD_SEPARATOR = ';';

export const TABULATION_SYMBOL = '\t';

export const DB_NAME = 'MongoDB';
