import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { LoansModel } from 'loans/loans.entity';
import { MembersModel } from 'members/members.entity';
import sequelize from 'sequelize';
import { BooksModel } from './books.entity';
import { LoanBookDto, ReturnBookDto } from './dto/loan-book.dto';

@Injectable()
export class BooksService {
  constructor(
    @InjectModel(BooksModel)
    private readonly booksModel: typeof BooksModel,

    @InjectModel(MembersModel)
    private readonly membersModel: typeof MembersModel,

    @InjectModel(LoansModel)
    private readonly loansModel: typeof LoansModel,
  ) {}

  async checkBooks() {
    const books = await this.booksModel.findAll({
      attributes: [
        'code',
        'title',
        'author',
        'stock',
        [sequelize.literal('stock - COUNT(loans.id)'), 'available'],
      ],
      include: [
        {
          model: LoansModel,
          attributes: [],
          where: { return_date: null },
          required: false,
        },
      ],
      group: ['BooksModel.code']
    });

    return books;
  }

  async loan(dto: LoanBookDto) {
    const member = await this.membersModel.findByPk(dto.member_code);
    const book = await this.booksModel.findByPk(dto.book_code);

    if (!member) {
      throw new NotFoundException('Member not found');
    }

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    if (member.penalty_end_date && member.penalty_end_date > new Date()) {
      throw new NotFoundException('Member is currently penalized');
    }

    const loanCount = await this.loansModel.count({
      where: {
        member_code: dto.member_code,
        return_date: null,
      },
    });

    if (loanCount >= 2) {
      throw new NotFoundException('Member cannot borrow more than 2 books');
    }

    const loanBook = await this.loansModel.findOne({
      where: {
        book_code: dto.book_code,
        return_date: null,
      },
    });

    if (loanBook) {
      throw new NotFoundException('Book is already loan');
    }

    return await this.loansModel.create({
      member_code: dto.member_code,
      book_code: dto.book_code,
      loan_date: new Date(),
    });
  }

  async return(dto: ReturnBookDto) {
    const today = new Date();
    const loanMemberBook = await this.loansModel.findOne({
      where: {
        member_code: dto.member_code,
        book_code: dto.book_code,
        return_date: null,
      },
    });

    if (!loanMemberBook) {
      throw new BadRequestException('This member did not borrow this book');
    }

    await loanMemberBook.update({
      return_date: today,
    });

    const loanDate = new Date(loanMemberBook.loan_date);
    const diffDays = Math.floor(
      (today.getTime() - loanDate.getTime()) / (1000 * 60 * 60 * 24),
    );

    if (diffDays > 7) {
      const penaltyUntil = new Date();
      penaltyUntil.setDate(penaltyUntil.getDate() + 3);

      await this.membersModel.update(
        { penalty_end_date: penaltyUntil },
        { where: { code: dto.member_code } },
      );
    }

    return {
      message: 'Book retured',
      lateDays: diffDays,
      penaltyApplied: diffDays > 7,
    };
  }
}
