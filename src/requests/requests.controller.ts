import { Controller, Get, Post, Body, Patch, Param, ParseIntPipe, UseGuards, Req, UnauthorizedException, NotFoundException, ParseEnumPipe } from '@nestjs/common';
import { RequestsService } from './requests.service';
import { CreateRequestDto } from './dto/create-request.dto';
import { UpdateRequestDto } from './dto/update-request.dto';
import { AuthGuard } from '@nestjs/passport';
import { RequestStatus } from './enums/request-status.enum';

@Controller()
export class RequestsController {
  constructor(private readonly requestsService: RequestsService) {}

  // Crear nueva solicitud
  @UseGuards(AuthGuard('jwt'))
  @Post("solicitudes")
  async create(@Req() req, @Body() createRequestDto: CreateRequestDto) {
    try{
      if(req.user.role.role_name !== 'cliente'){
        throw new UnauthorizedException("Su usuario no posee los permisos para usar este endpoint");
      }
      const request = await this.requestsService.create(req.user.userId, createRequestDto);
      return { success: true, message: "Solicitud guardada con exito!", content: request};
    }catch(e){
      return { success: false, message: e.message, content: []};
    }
  }

  // Traer solicitudes del usuario logueado
  @UseGuards(AuthGuard('jwt'))
  @Get("solicitudes")
  async findAll(@Req() req) {
    try{
      const requests= await this.requestsService.findAllByUserAndByRole(req.user.userId, req.user.role.role_name)

      if(!requests || (Array.isArray(requests) && requests.length === 0)){
        throw new NotFoundException("No se encontraron solicitudes para el usuario solicitado")
      }
      return { success: true, message: "Solicitudes encontradas con exito", content: requests};

    }catch(e){
      return { success: false, message: e.message, content: []};
    }
  }

  // Traer una solicitud por id
  @UseGuards(AuthGuard('jwt'))
  @Get('solicitudes/:id')
  async findOne(@Req() req, @Param('id', ParseIntPipe) id: number) {
    try{
        const {request, history} = await this.requestsService.findOne(id)
        if(!request || (Array.isArray(request) && request.length === 0)){
          throw new NotFoundException("No se encontro una solicitud con el id proporcionado")
        }
        const messageError= "Su usuario no posee los permisos para acceder a la informacion de la solicitud requerida"
        const role= req.user.role.role_name;
        switch(role){
          case "cliente": 
            if(request.createdBy.id !== req.user.userId){
              throw new UnauthorizedException(messageError);
            }
            break;
          case "administrador":
            if(request.assignedTo.id !== req.user.userId){
              throw new UnauthorizedException(messageError);
            }
            break;
          case "soporte":
            if(request.assignedTo.id !== req.user.userId){
              throw new UnauthorizedException(messageError);
            }
            break;
        }

        return { success: true, message: "Solicitud obtenida con exito", content: {...request, history}};
    }catch(e){
        return { success: false, message: e.message, content: []};
    }
  }

  @UseGuards(AuthGuard('jwt'))
  @Get("reportes/solicitudes/:status")
  async findAllReports(@Req() req, @Param('status', new ParseEnumPipe(RequestStatus)) status: RequestStatus) {
    try{
      const requests= await this.requestsService.findAllReportsByStatus(req.user.userId, status)

      if(!requests || (Array.isArray(requests) && requests.length === 0)){
        throw new NotFoundException("No se encontraron solicitudes con el estado " ,status)
      }
      return { success: true, message: "Solicitudes encontradas con exito", content: requests};

    }catch(e){
      return { success: false, message: e.message, content: []};
    }
  }
  

  // Actualizar estado o campos de la solicitud
  @UseGuards(AuthGuard('jwt'))
  @Patch('solicitudes/:id')
  async update(
    @Req() req,
    @Param('id', ParseIntPipe) id: number,
    @Body() updateRequestDto: UpdateRequestDto,
  ) {
    try{

      if(req.user.role.role_name == 'cliente'){
        throw new UnauthorizedException("Su usuario no posee los permisos para usar este endpoint");
      }
      const {request} = await this.requestsService.findOne(id)
      if(!request || (Array.isArray(request) && request.length === 0)){
        throw new NotFoundException("No se encontro una solicitud con el id proporcionado")
      }
      if(request.assignedTo.id !== req.user.userId && req.user.role.role_name !== 'administrador'){
        throw new UnauthorizedException("Su usuario no posee los permisos para acceder a la informacion de la solicitud requerida");
      }
      const updatedRequest= await this.requestsService.update(req.user.userId, request, updateRequestDto);

      return { success: true, message: "Solicitud actualizada con exito", content: updatedRequest};

    }catch(e){
      return { success: false, message: e.message, content: []};
    }
  }
}
