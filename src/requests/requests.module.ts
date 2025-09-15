import { Module } from '@nestjs/common';
import { RequestsService } from './requests.service';
// import { UsersService } from '../users/users.service'
import { RequestsController } from './requests.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Request } from '../requests/entities/request.entity';
import { User } from '../users/entities/user.entity';
import { RequestHistory } from 'src/requests_history/entities/requests_history.entity';
// import { RequestsHistoryService } from 'src/requests_history/requests_history.service';
import { UsersModule } from 'src/users/users.module';
import { RequestsHistoryModule } from 'src/requests_history/requests_history.module';

@Module({
  imports: [TypeOrmModule.forFeature([Request, User, RequestHistory]), UsersModule, RequestsHistoryModule],
  controllers: [RequestsController],
  providers: [RequestsService],
})
export class RequestsModule {}
