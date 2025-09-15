import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from './entities/role.entity';

@Injectable()
export class RolesService {
    constructor(
    @InjectRepository(Role)
        private readonly roleRepository: Repository<Role>,
      ) {}

    async findOneById(id:number){
        return await this.roleRepository.findOne({ where: { id: id } });
    }  
}
