import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCuentasContableDto } from './dto/create-cuentas_contable.dto';
import { UpdateCuentasContableDto } from './dto/update-cuentas_contable.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { CuentasContable } from './entities/cuentas_contable.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CuentasContablesService {
  constructor(
    @InjectRepository(CuentasContable)
      private readonly CuentasContablesRepository: Repository<CuentasContable>,
  ){}
  async create(createCuentasContableDto: CreateCuentasContableDto) {
    const Cuentas_contables = await this.CuentasContablesRepository.create(createCuentasContableDto);
    return await this.CuentasContablesRepository.save(Cuentas_contables);
  }

  async findAll() {
    return await this.CuentasContablesRepository.find();
  }

  async findOne(id: string) {
    const CuentasContables = await this.CuentasContablesRepository.findOne({where: {id}});
    if(!CuentasContables){
      throw new NotFoundException(`La Cuenta Contable con el id ${id} no fue encontrada`);
    }
    return CuentasContables
  }

  async update(id: string, updateCuentasContableDto: UpdateCuentasContableDto) {
    const CuentasContable = await this.findOne(id);
    Object.assign(CuentasContable, updateCuentasContableDto);
    return await this.CuentasContablesRepository.save(CuentasContable);
  }

  async remove(id: string) {
    const CuentaContable = await this.findOne(id);
    await this.CuentasContablesRepository.remove(CuentaContable);
  }
}
