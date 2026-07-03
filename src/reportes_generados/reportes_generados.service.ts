import { Injectable } from '@nestjs/common';
import { CreateReportesGeneradoDto } from './dto/create-reportes_generado.dto';
import { UpdateReportesGeneradoDto } from './dto/update-reportes_generado.dto';

@Injectable()
export class ReportesGeneradosService {
  create(createReportesGeneradoDto: CreateReportesGeneradoDto) {
    return 'This action adds a new reportesGenerado';
  }

  findAll() {
    return `This action returns all reportesGenerados`;
  }

  findOne(id: number) {
    return `This action returns a #${id} reportesGenerado`;
  }

  update(id: number, updateReportesGeneradoDto: UpdateReportesGeneradoDto) {
    return `This action updates a #${id} reportesGenerado`;
  }

  remove(id: number) {
    return `This action removes a #${id} reportesGenerado`;
  }
}
