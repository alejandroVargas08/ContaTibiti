import { PartialType } from '@nestjs/mapped-types';
import { CreateReportesGeneradoDto } from './create-reportes_generado.dto';

export class UpdateReportesGeneradoDto extends PartialType(CreateReportesGeneradoDto) {}
