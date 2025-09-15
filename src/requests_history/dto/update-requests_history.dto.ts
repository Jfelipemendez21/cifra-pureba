import { PartialType } from '@nestjs/mapped-types';
import { CreateRequestsHistoryDto } from './create-requests_history.dto';

export class UpdateRequestsHistoryDto extends PartialType(CreateRequestsHistoryDto) {}
