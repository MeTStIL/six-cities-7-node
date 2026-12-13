import * as Mongoose from 'mongoose';
import { IDatabaseClient } from './database-client.interface';
import { inject, injectable } from 'inversify';
import { Component } from '../../types';
import { ILogger } from '../logger';
import { setTimeout } from 'node:timers/promises';

const CONFIG = {
  retryCount: 5,
  retryTimeout: 1000,
} as const;

@injectable()
export class MongoDatabaseClient implements IDatabaseClient {
  private mongoose!: typeof Mongoose;
  private isConnected: boolean;

  constructor(@inject(Component.Logger) private readonly logger: ILogger) {
    this.isConnected = false;
  }

  public isConnectedToDatabase() {
    return this.isConnected;
  }

  public async connect(uri: string): Promise<void> {
    if (this.isConnectedToDatabase()) {
      throw new Error('MongoDB client already connected');
    }

    this.logger.info('Trying to connect to MongoDB…');

    let attempt = 0;
    while (attempt < CONFIG.retryCount) {
      try {
        this.mongoose = await Mongoose.connect(uri);
        this.isConnected = true;
        this.logger.info('Database connection established');
        return;
      } catch (error) {
        attempt++;

        this.logger.error(`Failed to connect to the database. Attempt ${attempt}`, error as Error);

        await setTimeout(CONFIG.retryTimeout);
      }
    }

    throw new Error(`Unable to establish database connection after ${CONFIG.retryCount}`);
  }

  public async disconnect(): Promise<void> {
    if (!this.isConnectedToDatabase()) {
      throw new Error('Not connected to the database');
    }

    await this.mongoose.disconnect?.();
    this.isConnected = false;
    this.logger.info('Database connection closed.');
  }
}
