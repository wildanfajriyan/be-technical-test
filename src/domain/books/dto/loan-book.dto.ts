import { IsString } from 'class-validator';

export class LoanBookDto {
  @IsString()
  member_code: string;

  @IsString()
  book_code: string;
}

export class ReturnBookDto extends LoanBookDto {}
