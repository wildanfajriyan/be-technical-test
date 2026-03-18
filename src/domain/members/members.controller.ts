import { Body, Controller, Get, Logger, Post } from '@nestjs/common';
import { MembersService } from './members.service';

@Controller('members')
export class MembersController {
  constructor(private readonly membersService: MembersService) {}

  @Get('')
  checkBooks() {
    return this.membersService.checkMembers();
  }
}
