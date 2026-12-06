import { IMiddleware } from './middleware.interface';
import { IDocumentExist } from '../../../types';
import { NextFunction, Request, Response } from 'express';
import { HttpError } from '../errors';
import { StatusCodes } from 'http-status-codes';

export class DocumentExistMiddleware implements IMiddleware {
  constructor(
    private readonly service: IDocumentExist,
    private readonly entityName: string,
    private readonly paramName: string,
  ) {}

  public async execute({ params }: Request, _res: Response, next: NextFunction): Promise<void> {
    const documentId = params[this.paramName];

    if (!(await this.service.exist(documentId))) {
      throw new HttpError(
        StatusCodes.NOT_FOUND,
        `${this.entityName} with ${documentId} not found.`,
        'DocumentExistMiddleware',
      );
    }

    next();
  }
}
