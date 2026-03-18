import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { LoansModel } from 'loans/loans.entity';
import { MembersModel } from 'members/members.entity';
import sequelize from 'sequelize';

@Injectable()
export class MembersService {
  constructor(
    @InjectModel(MembersModel)
    private readonly membersModel: typeof MembersModel,
  ) {}

  async checkMembers() {
    const members = await this.membersModel.findAll({
      attributes: [
        'code',
        'name',
        [sequelize.literal('COUNT(loans.id)'), 'loanBooks'],
      ],
      include: [
        {
          model: LoansModel,
          attributes: [],
          where: { return_date: null },
          required: false,
        },
      ],
      group: ['MembersModel.code'],
    });

    return members;
  }
}
