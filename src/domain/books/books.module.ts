import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { LoansModel } from 'loans/loans.entity';
import { MembersModel } from 'members/members.entity';
import { BooksController } from './books.controller';
import { BooksService } from './books.service';
import { BooksModel } from './books.entity';

@Module({
  imports: [SequelizeModule.forFeature([LoansModel, MembersModel, BooksModel])],
  controllers: [BooksController],
  providers: [BooksService],
  exports: [BooksService],
})
export class BooksModule {}
