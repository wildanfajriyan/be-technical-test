import { BooksModel } from 'books/books.entity';
import { MembersModel } from 'members/members.entity';
import {
  AutoIncrement,
  BelongsTo,
  Column,
  CreatedAt,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
  UpdatedAt,
} from 'sequelize-typescript';

@Table({
  tableName: 'loans',
  timestamps: true,
})
export class LoansModel extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column
  declare id: number;

  @ForeignKey(() => MembersModel)
  @Column
  member_code: string;

  @ForeignKey(() => BooksModel)
  @Column
  book_code: string;

  @Column
  loan_date: Date;

  @Column({
    allowNull: true,
  })
  return_date: Date;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;

  @BelongsTo(() => MembersModel)
  member: MembersModel[];
}
