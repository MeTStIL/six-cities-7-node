import { Expose } from 'class-transformer';

export class AvatarRdo {
  @Expose()
  public avatar!: string;
}
