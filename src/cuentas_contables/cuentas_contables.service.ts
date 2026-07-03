import { Injectable } from '@nestjs/common';
import { CreateCuentasContableDto } from './dto/create-cuentas_contable.dto';
import { UpdateCuentasContableDto } from './dto/update-cuentas_contable.dto';

@Injectable()
export class CuentasContablesService {
  create(createCuentasContableDto: CreateCuentasContableDto) {
    return 'This action adds a new cuentasContable';
  }

  findAll() {
    return `This action returns all cuentasContables`;
  }

  findOne(id: number) {
    return `This action returns a #${id} cuentasContable`;
  }

  update(id: number, updateCuentasContableDto: UpdateCuentasContableDto) {
    return `This action updates a #${id} cuentasContable`;
  }

  remove(id: number) {
    return `This action removes a #${id} cuentasContable`;
  }
}
