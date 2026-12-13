import { Logger as PinoInstance, pino, transport } from 'pino';
import { ILogger } from '../logger.interface';
import { injectable } from 'inversify';
import { resolve } from 'node:path';

const LOG_FILE_PATH = 'logs/rest.log';

@injectable()
export class PinoLogger implements ILogger {
  private readonly logger: PinoInstance;

  constructor() {
    const destination = resolve(process.cwd(), LOG_FILE_PATH);

    const multiTransport = transport({
      targets: [
        {
          target: 'pino/file',
          options: { destination, mkdir: true },
          level: 'debug',
        },
        {
          target: 'pino/file',
          level: 'info',
          options: {},
        },
      ],
    });

    this.logger = pino({}, multiTransport);
    this.logger.info('PinoLogger created…');
  }

  public info(message: string, ...args: Array<unknown>): void {
    this.logger.info(message, ...args);
  }

  public warn(message: string, ...args: Array<unknown>): void {
    this.logger.warn(message, ...args);
  }

  public error(message: string, error: Error, ...args: Array<unknown>): void {
    this.logger.error(error, message, ...args);
  }

  public debug(message: string, ...args: Array<unknown>): void {
    this.logger.debug(message, ...args);
  }
}
