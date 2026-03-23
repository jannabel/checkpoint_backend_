import { PartialType } from '@nestjs/mapped-types';
import { CreateNdaDto } from './create-nda.dto';

export class UpdateNdaDto extends PartialType(CreateNdaDto) {}
