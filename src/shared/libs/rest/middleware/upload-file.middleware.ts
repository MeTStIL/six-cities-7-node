import { IMiddleware } from './middleware.interface';
import { NextFunction, Request, RequestHandler, Response } from 'express';
import multer, { diskStorage, MulterError, type Options } from 'multer';
import { extension } from 'mime-types';
import { nanoid } from 'nanoid';
import { StatusCodes } from 'http-status-codes';
import { HttpError } from '../errors';
import { ALLOWED_MIME_TYPES, MAX_UPLOAD_FILE_SIZE_BYTES } from '../../../constants';

export class UploadFileMiddleware implements IMiddleware {
  private readonly uploadSingleFileMiddleware: RequestHandler;

  constructor(
    private readonly uploadDirectory: string,
    private readonly fieldName: string,
    private readonly allowedMimeTypes: ReadonlyArray<string> = ALLOWED_MIME_TYPES,
    private readonly maxFileSizeBytes: number = MAX_UPLOAD_FILE_SIZE_BYTES,
  ) {
    const storage = diskStorage({
      destination: this.uploadDirectory,
      filename: (_req, file, callback) => {
        const fileExtension = extension(file.mimetype);
        if (!fileExtension) {
          callback(new HttpError(StatusCodes.BAD_REQUEST, 'Unsupported file type.', 'UploadFileMiddleware'), '');
          return;
        }

        const filename = nanoid();
        callback(null, `${filename}.${fileExtension}`);
      },
    });

    const fileFilter: Options['fileFilter'] = (_req, file, callback) => {
      if (!this.allowedMimeTypes.includes(file.mimetype) || !extension(file.mimetype)) {
        callback(
          new HttpError(
            StatusCodes.BAD_REQUEST,
            `Invalid file type. Allowed types: ${this.allowedMimeTypes.join(', ')}.`,
            'UploadFileMiddleware',
          ),
        );
        return;
      }

      callback(null, true);
    };

    this.uploadSingleFileMiddleware = multer({
      storage,
      fileFilter,
      limits: {
        fileSize: this.maxFileSizeBytes,
        files: 1,
      },
    }).single(this.fieldName);
  }

  public execute(req: Request, res: Response, next: NextFunction): Promise<void> {
    return new Promise((resolve, reject) => {
      this.uploadSingleFileMiddleware(req, res, (error) => {
        if (error) {
          if (error instanceof MulterError) {
            reject(new HttpError(StatusCodes.BAD_REQUEST, error.message, 'UploadFileMiddleware'));
            return;
          }

          reject(error);
          return;
        }

        if (!req.file) {
          reject(
            new HttpError(
              StatusCodes.BAD_REQUEST,
              `File in field "${this.fieldName}" is required.`,
              'UploadFileMiddleware',
            ),
          );
          return;
        }

        resolve();
        return next();
      });
    });
  }
}
