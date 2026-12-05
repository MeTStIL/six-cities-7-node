import { Expose, Type } from 'class-transformer';
import { UserRdo } from '../../user';

export class CommentRdo {
  @Expose()
  public id!: string;

  @Expose()
  public text!: string;

  @Expose()
  public date!: Date;

  @Expose()
  public rating!: number;

  @Expose({ name: 'userId' })
  @Type(() => UserRdo)
  public user!: UserRdo;
}
