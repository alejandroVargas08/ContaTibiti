import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ReportesGeneradosService } from './reportes_generados.service';
import { CreateReportesGeneradoDto } from './dto/create-reportes_generado.dto';
import { UpdateReportesGeneradoDto } from './dto/update-reportes_generado.dto';

@Controller('reportes-generados')
export class ReportesGeneradosController {
  constructor(private readonly reportesGeneradosService: ReportesGeneradosService) {}

  @Post()
  create(@Body() createReportesGeneradoDto: CreateReportesGeneradoDto) {
    return this.reportesGeneradosService.create(createReportesGeneradoDto);
  }

  @Get()
  findAll() {
    return this.reportesGeneradosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.reportesGeneradosService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateReportesGeneradoDto: UpdateReportesGeneradoDto) {
    return this.reportesGeneradosService.update(+id, updateReportesGeneradoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.reportesGeneradosService.remove(+id);
  }
}
