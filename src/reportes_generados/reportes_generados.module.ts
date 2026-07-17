import { Module } from '@nestjs/common';
import { ReportesGeneradosService } from './reportes_generados.service';
import { ReportesGeneradosController } from './reportes_generados.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportesGenerado } from './entities/reportes_generado.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([ReportesGenerado])
  ],
  exports: [TypeOrmModule],
  controllers: [ReportesGeneradosController],
  providers: [ReportesGeneradosService],
})
export class ReportesGeneradosModule {}
