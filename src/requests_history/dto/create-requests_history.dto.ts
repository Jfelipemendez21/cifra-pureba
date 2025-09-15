import { IsEnum, IsNotEmpty, IsOptional, IsString, IsNumber } from 'class-validator';
import { RequestAction } from '../enums/request-action.enum';

export class CreateRequestsHistoryDto {
  @IsEnum(RequestAction)
  @IsNotEmpty()
  action: RequestAction; // abierta, en_proceso, cerrada

  @IsNumber()
  @IsNotEmpty()
  userId: number; // id del usuario que hace la acción

  @IsNumber()
  @IsNotEmpty()
  requestId: number; // id de la solcitud que hace la acción

  @IsOptional()
  @IsString()
  response?: string;
}