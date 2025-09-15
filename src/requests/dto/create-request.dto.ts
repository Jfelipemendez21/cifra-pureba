import { IsNotEmpty, IsOptional, IsNumber, IsEnum, IsString } from 'class-validator';
import { RequestAction } from 'src/requests_history/enums/request-action.enum';
import { RequestStatus} from '../enums/request-status.enum'

export class CreateRequestDto {

  @IsEnum(RequestStatus)
  @IsNotEmpty()
  status: RequestStatus; // pending, approved, etc.

  @IsString()
  @IsNotEmpty()
  description: string

  @IsOptional()
  @IsNumber()
  assignedToId?: number; // id del usuario que resuelve

}
