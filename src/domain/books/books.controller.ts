import { Body, Controller, Get, Logger, Post } from '@nestjs/common';
import { LoanBookDto, ReturnBookDto } from './dto/loan-book.dto';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get('')
  checkBooks() {
    return this.booksService.checkBooks();
  }

  @Post('loan')
  loan(@Body() dto: LoanBookDto) {
    Logger.log('DTO Loan book', dto);
    return this.booksService.loan(dto);
  }

  @Post('return')
  return(@Body() dto: ReturnBookDto) {
    return this.booksService.return(dto);
  }
}
