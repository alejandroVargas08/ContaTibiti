import { Module } from '@nestjs/common';
import { PresopuestoService } from './presopuesto.service';
import { PresopuestoController } from './presopuesto.controller';

@Module({
  controllers: [PresopuestoController],
  providers: [PresopuestoService],
})
export class PresopuestoModule {}
