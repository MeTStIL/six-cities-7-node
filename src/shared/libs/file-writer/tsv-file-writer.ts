import { IFileWriter } from './file-writer.interface';
import { createWriteStream, WriteStream } from 'node:fs';

export class TsvFileWriter implements IFileWriter {
  private stream: WriteStream;

  constructor(filename: string) {
    this.stream = createWriteStream(filename, {
      flags: 'w',
      encoding: 'utf-8',
      autoClose: true,
    });
  }

  public async write(row: string): Promise<void> {
    const writeSuccess = this.stream.write(`${row}\n`);
    if (!writeSuccess) {
      return new Promise((resolve, reject) => {
        this.stream.once('drain', () => resolve());
        this.stream.once('error', reject);
      });
    }
  }

  public async close(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.stream.once('finish', () => resolve());
      this.stream.once('error', reject);
      this.stream.end();
    });
  }
}
