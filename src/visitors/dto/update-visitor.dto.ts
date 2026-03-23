import { PartialType } from '@nestjs/mapped-types';
import { RegisterVisitDto } from './create-visitor.dto';

export class UpdateVisitorDto extends PartialType(RegisterVisitDto) {}
