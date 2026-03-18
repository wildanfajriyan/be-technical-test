import { Module } from '@nestjs/common';
import { BooksModule } from 'books/books.module';
import { DatabaseModule } from './database/database.module';
import { MembersModule } from 'members/members.module';

@Module({
  imports: [BooksModule, DatabaseModule, MembersModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
