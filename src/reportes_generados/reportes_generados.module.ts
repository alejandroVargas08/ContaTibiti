import { Module } from '@nestjs/common';
import { ReportesGeneradosService } from './reportes_generados.service';
import { ReportesGeneradosController } from './reportes_generados.controller';

@Module({
  controllers: [ReportesGeneradosController],
  providers: [ReportesGeneradosService],
})
export class ReportesGeneradosModule {}
