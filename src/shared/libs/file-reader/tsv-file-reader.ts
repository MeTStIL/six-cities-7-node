import { IFileReader } from './file-reader.interface';
import EventEmitter from 'node:events';
import { createReadStream } from 'node:fs';

const KB_16 = 16384;

export interface TsvFileReader {
  on(eventName: 'line', listener: (line: string, resolve: () => void) => void): this;
  on(eventName: 'end', listener: (parsedLineCount: number) => void): this;

  emit(eventName: 'line', line: string, resolve: () => void): boolean;
  emit(eventName: 'end', parsedLineCount: number): boolean;
}

export class TsvFileReader extends EventEmitter implements IFileReader {
  constructor(private readonly filename: string) {
    super();
  }

  public async read(): Promise<void> {
    try {
      const readStream = createReadStream(this.filename, {
        highWaterMark: KB_16,
        encoding: 'utf-8',
      });

      let remainingData = '';
      let importedRowCount = 0;

      for await (const chunk of readStream) {
        remainingData += chunk.toString();

        let nextLinePosition = remainingData.indexOf('\n');

        while (nextLinePosition >= 0) {
          const completeRow = remainingData.slice(0, nextLinePosition + 1);
          remainingData = remainingData.slice(nextLinePosition + 1);
          importedRowCount++;

          await new Promise<void>((resolve) => {
            this.emit('line', completeRow, resolve);
          });

          nextLinePosition = remainingData.indexOf('\n');
        }
      }

      this.emit('end', importedRowCount);
    } catch {
      throw new Error(`Can't import data from file: ${this.filename}`);
    }
  }
}
