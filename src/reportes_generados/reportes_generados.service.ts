import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateReportesGeneradoDto } from './dto/create-reportes_generado.dto';
import { UpdateReportesGeneradoDto } from './dto/update-reportes_generado.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ReportesGenerado } from './entities/reportes_generado.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ReportesGeneradosService {

  constructor(
    @InjectRepository(ReportesGenerado)
    private readonly reportesGeneradosRepository: Repository<ReportesGenerado>,
  ){}

  async create(createReportesGeneradoDto: CreateReportesGeneradoDto) {
    const ReportesGenerados = await this.reportesGeneradosRepository.create(createReportesGeneradoDto);
    return await this.reportesGeneradosRepository.save(ReportesGenerados);
  }

  async findAll() {
    return await this.reportesGeneradosRepository.find();
  }

  async findOne(id: string) {
    const Reportesgenerados = await this.reportesGeneradosRepository.findOne({where: {id}});
    if(!Reportesgenerados){
      throw new NotFoundException(`El Reporte Generado con id ${id} no fue encontrado`);
    } 
    return Reportesgenerados;
  }

  async update(id: string, updateReportesGeneradoDto: UpdateReportesGeneradoDto) {
    const reportesGenerados = await this.findOne(id);
    Object.assign(reportesGenerados, updateReportesGeneradoDto);
    return await this.reportesGeneradosRepository.save(reportesGenerados);
  }

  async remove(id: string) {
    const REPORTESgenerados = await this.findOne(id);
    await this.reportesGeneradosRepository.remove(REPORTESgenerados);
  }
}
