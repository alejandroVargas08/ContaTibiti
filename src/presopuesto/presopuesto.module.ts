import { Module } from '@nestjs/common';
import { PresopuestoService } from './presopuesto.service';
import { PresopuestoController } from './presopuesto.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Presopuesto } from './entities/presopuesto.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Presopuesto])
  ],
  exports:[TypeOrmModule],
  controllers: [PresopuestoController],
  providers: [PresopuestoService],
})
export class PresopuestoModule {}
