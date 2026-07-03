import { Module } from '@nestjs/common';
import { CuentasContablesService } from './cuentas_contables.service';
import { CuentasContablesController } from './cuentas_contables.controller';

@Module({
  controllers: [CuentasContablesController],
  providers: [CuentasContablesService],
})
export class CuentasContablesModule {}
