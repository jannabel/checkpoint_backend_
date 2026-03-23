import { PartialType } from '@nestjs/mapped-types';
import { CreateVisitTypeDto } from './create-visit-type.dto';

export class UpdateVisitTypeDto extends PartialType(CreateVisitTypeDto) {}
