import { Injectable, NotFoundException, InternalServerErrorException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Request } from './entities/request.entity';
import {UsersService} from '../users/users.service'
import { CreateRequestDto } from './dto/create-request.dto';
import { UpdateRequestDto } from './dto/update-request.dto';
import { User } from 'src/users/entities/user.entity';
import { RequestsHistoryService } from 'src/requests_history/requests_history.service';
import { RequestStatus } from './enums/request-status.enum';

@Injectable()
export class RequestsService {
  constructor(
    @InjectRepository(Request)
    private readonly requestRepository: Repository<Request>,
    private readonly usersService: UsersService,
    private readonly requestHistory: RequestsHistoryService
  ) {}

  async findOne(id: number) {
    try{
      const request = await this.requestRepository.findOne({ where: { id } });
      if(!request){
        throw new NotFoundException("No se encontro una solicitud con el id proporcionado")
      }
      const requestHistory = await this.requestHistory.findOne(request.id)
      if(requestHistory) delete requestHistory.request
      return {request, history: requestHistory ? requestHistory : []} 
    }catch(e){
      throw new InternalServerErrorException(e.message)
    }
  }

  async findAllReportsByStatus(userId: number, status: RequestStatus){
    const user = await this.usersService.findOne(userId);
    if(!user){
      throw new NotFoundException("No se encontro un usuario con el id proporcionado")
    }
    let condition ={}
    switch (user.role.role_name){
      case "cliente":
        condition = { where: {createdBy:{id: userId}, status: status}}
        break
      case "soporte":
        condition = { where: {assignedTo:{id: userId}, status: status}}
        break
    }
    return await this.requestRepository.find(condition);
  }

  async findAllByUserAndByRole(userId: number, role: string) {
    const user = await this.usersService.findOne(userId);
    if(!user){
      throw new NotFoundException("No se encontro un usuario con el id proporcionado")
    }
    let condition ={}
    switch (role){
      case "cliente":
        condition = { where: {createdBy:{id: userId}}}
        break
      case "soporte":
        condition = { where: {assignedTo:{id: userId}}}
        break
    }
    return await this.requestRepository.find(condition);
  }

  async create(userId: number, createRequestDto: CreateRequestDto) {
    try {
      if (!userId) {
        throw new BadRequestException('El ID del usuario creador es obligatorio');
      }

      const request = this.requestRepository.create({
        ...createRequestDto,
        createdBy: { id: userId } as User,
        assignedTo: createRequestDto.assignedToId
          ? ({ id: createRequestDto.assignedToId } as User)
          : null,
      });

      return await this.requestRepository.save(request);
    } catch (error) {
      throw new InternalServerErrorException(`Error al crear la solicitud: ${error.message}`);
    }
  }

  async update(userId: number ,requestExist: Request, updateRequestDto: UpdateRequestDto) {
    try {
      if (!requestExist) {
        throw new NotFoundException('La solicitud a actualizar no existe');
      }
      requestExist.description = updateRequestDto.description ?? requestExist.description;
      requestExist.status = updateRequestDto.status ?? requestExist.status;
      requestExist.assignedTo = updateRequestDto.assignedToId
        ? ({ id: updateRequestDto.assignedToId } as User)
        : requestExist.assignedTo;

      const requesteUpdated= await this.requestRepository.save(requestExist);

      const requestHistory = {
        action: updateRequestDto.action,
        response: updateRequestDto.response,
        userId: userId,
        requestId : requestExist.id
      }

      await this.requestHistory.create(requestHistory)

      return requesteUpdated

    } catch (error) {
      throw new InternalServerErrorException(`Error al actualizar la solicitud: ${error.message}`);
    }
  }
}
