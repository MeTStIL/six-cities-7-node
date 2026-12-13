export interface IDocumentAuthor {
  isAuthor(documentId: string, authorId: string): Promise<boolean>;
}
