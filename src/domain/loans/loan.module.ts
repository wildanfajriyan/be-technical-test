import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { LoansModel } from './loans.entity';

@Module({
  imports: [SequelizeModule.forFeature([LoansModel])],
  controllers: [],
  providers: [],
})
export class LoansModule {}
