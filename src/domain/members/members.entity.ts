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
  tableName: 'members',
  timestamps: true,
})
export class MembersModel extends Model {
  @PrimaryKey
  @Column
  code: string;

  @Column
  name: string;

  @Column({
    type: DataType.DATE,
  })
  penalty_end_date: Date;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;

  @HasMany(() => LoansModel)
  loans: LoansModel[];
}
