import { PartialType} from '@nestjs/mapped-types';
import { CreateRequestDto } from './create-request.dto';
import { IsNotEmpty, IsEnum, IsString } from 'class-validator';
import { RequestAction } from 'src/requests_history/enums/request-action.enum';

export class UpdateRequestDto extends PartialType(CreateRequestDto) {

    @IsEnum(RequestAction)
    @IsNotEmpty()
    action : RequestAction
  
    @IsString()
    @IsNotEmpty()
    response : string

}
