import { Module } from '@nestjs/common';
import { TransacionesService } from './transaciones.service';
import { TransacionesController } from './transaciones.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Transacione } from './entities/transacione.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Transacione])
  ],
  exports: [TypeOrmModule],
  controllers: [TransacionesController],
  providers: [TransacionesService],
})
export class TransacionesModule {}
