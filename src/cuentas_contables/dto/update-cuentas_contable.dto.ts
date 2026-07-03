import { PartialType } from '@nestjs/mapped-types';
import { CreateCuentasContableDto } from './create-cuentas_contable.dto';

export class UpdateCuentasContableDto extends PartialType(CreateCuentasContableDto) {}
