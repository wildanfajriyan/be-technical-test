import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { MembersController } from './members.controller';
import { MembersService } from './members.service';
import { MembersModel } from './members.entity';

@Module({
  imports: [SequelizeModule.forFeature([MembersModel])],
  controllers: [MembersController],
  providers: [MembersService],
})
export class MembersModule {}
