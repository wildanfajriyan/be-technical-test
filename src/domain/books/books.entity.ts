import { LoansModel } from 'loans/loans.entity';
import {
  Column,
  CreatedAt,
  DataType,
  HasMany,
  Model,
  PrimaryKey,
  Table,
  UpdatedAt,
} from 'sequelize-typescript';

@Table({
  tableName: 'books',
  timestamps: true,
})
export class BooksModel extends Model {
  @PrimaryKey
  @Column
  code: string;

  @Column
  title: string;

  @Column
  author: string;

  @Column
  stock: number;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;

  @HasMany(() => LoansModel)
  loans: LoansModel[]
}
