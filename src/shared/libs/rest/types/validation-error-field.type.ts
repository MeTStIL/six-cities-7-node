export interface IValidationErrorField {
  property: string;
  value?: unknown;
  messages: Array<string>;
}
