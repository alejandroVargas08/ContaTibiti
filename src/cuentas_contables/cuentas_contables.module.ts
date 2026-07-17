import { Module } from '@nestjs/common';
import { CuentasContablesService } from './cuentas_contables.service';
import { CuentasContablesController } from './cuentas_contables.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CuentasContable } from './entities/cuentas_contable.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([CuentasContable])
  ],
  exports: [TypeOrmModule],
  controllers: [CuentasContablesController],
  providers: [CuentasContablesService],
})
export class CuentasContablesModule {}
