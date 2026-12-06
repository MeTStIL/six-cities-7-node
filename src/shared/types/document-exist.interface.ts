export interface IDocumentExist {
  exist(documentId: string): Promise<boolean>;
}
