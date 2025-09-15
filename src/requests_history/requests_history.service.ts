import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRequestsHistoryDto } from './dto/create-requests_history.dto';
import { RequestHistory } from './entities/requests_history.entity';

@Injectable()
export class RequestsHistoryService {
  constructor(
    @InjectRepository(RequestHistory) private readonly requestsHistoryRepository : Repository<RequestHistory>
  ){

  }
  async findOne(id: number) {
      return await this.requestsHistoryRepository.findOne({ where: { request: {id: id} } });
  }

  async create(createRequestHistoryDto: CreateRequestsHistoryDto) {
    try {
      const request = this.requestsHistoryRepository.create({
        ...createRequestHistoryDto,
        request : ({id: createRequestHistoryDto.requestId}),
        user:  ({ id: createRequestHistoryDto.userId })
      });

      return await this.requestsHistoryRepository.save(request);
    } catch (error) {
      throw new InternalServerErrorException(`Error al crear el log de la solicitud: ${error.message}`);
    }
  }
}
