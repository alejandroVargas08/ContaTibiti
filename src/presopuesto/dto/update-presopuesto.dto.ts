import { PartialType } from '@nestjs/mapped-types';
import { CreatePresopuestoDto } from './create-presopuesto.dto';

export class UpdatePresopuestoDto extends PartialType(CreatePresopuestoDto) {}
