export interface IFileWriter {
  write: (row: string) => Promise<void>;
  close: () => Promise<void>;
}
