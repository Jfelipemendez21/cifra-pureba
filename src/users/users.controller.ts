// users.controller.ts
import { Controller, Get, Post, Body, Patch, Param, ParseIntPipe, Req, UseGuards, UnauthorizedException } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  async create(@Req() req, @Body() createUserDto: CreateUserDto) {
    try{

      if(req.user.role.role_name !== 'administrador'){
        throw new UnauthorizedException("Su usuario no posee los permisos para usar este endpoint");
      }
      const user= await this.usersService.create(createUserDto);
        return { success: true, message: "Usuario creado con exito!", content: user};
    }catch(e){
      return { success: false, message: e.message, content: []};
    }
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  async findAll(@Req() req) {
    try{

      if(req.user.role.role_name !== 'administrador'){
        throw new UnauthorizedException("Su usuario no posee los permisos para usar este endpoint");
      }
      const users= await this.usersService.findAll();
      return { success: true, message: "Usuarios obtenidos!", content: users};
    }catch(e){
      return { success: false, message: e.message, content: []};
    }
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  async findOne(@Req() req, @Param('id', ParseIntPipe) id: number) {
    try{

      if(req.user.role.role_name !== 'administrador'){
        throw new UnauthorizedException("Su usuario no posee los permisos para usar este endpoint");
      }
      const user= await this.usersService.findOne(id);
      return { success: true, message: "Usuario obtenido!", content: user};
    }catch(e){
      return { success: false, message: e.message, content: []};
    }
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  async update(@Req() req, @Param('id', ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto) {
    try{

      if(req.user.role.role_name !== 'administrador'){
        throw new UnauthorizedException("Su usuario no posee los permisos para usar este endpoint");
      }
      const user = await this.usersService.update(id, updateUserDto);
      return { success: true, message: "Solicitud actualizada con exito!", content: user};
    }catch(e){
      return { success: false, message: e.message, content: []};
    }
  }

}
