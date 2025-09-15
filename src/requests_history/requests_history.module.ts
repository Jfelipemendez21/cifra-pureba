import { Module } from '@nestjs/common';
import { RequestsHistoryService } from './requests_history.service';
import { RequestHistory } from './entities/requests_history.entity';
import { Request } from '../requests/entities/request.entity';
import { User } from '../users/entities/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Request, User, RequestHistory])],
  controllers: [],
  providers: [RequestsHistoryService],
  exports: [RequestsHistoryService],
})
export class RequestsHistoryModule {}
