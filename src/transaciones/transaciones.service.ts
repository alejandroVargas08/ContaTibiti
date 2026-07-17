import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTransacioneDto } from './dto/create-transacione.dto';
import { UpdateTransacioneDto } from './dto/update-transacione.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Transacione } from './entities/transacione.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TransacionesService {
  constructor(
    @InjectRepository(Transacione)
    private readonly TransacioneRepository: Repository<Transacione>,
  ){}
  async create(createTransacioneDto: CreateTransacioneDto) {
    const Transaciones = await this.TransacioneRepository.create(createTransacioneDto);
    return await this.TransacioneRepository.save(Transaciones);
  }

  async findAll() {
    return await this.TransacioneRepository.find();
  }

  async findOne(id: string) {
    const Transaciones = await this.TransacioneRepository.findOne({where: { id }});
    if (!Transaciones){
      throw new NotFoundException(`Transacion con id ${id} no fue encontrado`);
    }
    return Transaciones;
  }

  async update(id: string, updateTransacioneDto: UpdateTransacioneDto) {
    const Transaciones = await this.findOne(id);
    Object.assign(Transaciones, updateTransacioneDto);
    return await this.TransacioneRepository.save(Transaciones);
  }

  async remove(id: string) {
    const Transaciones = await this.findOne(id);
    await this.TransacioneRepository.remove(Transaciones)
  }
}
