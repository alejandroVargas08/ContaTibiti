import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePresopuestoDto } from './dto/create-presopuesto.dto';
import { UpdatePresopuestoDto } from './dto/update-presopuesto.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Presopuesto } from './entities/presopuesto.entity';
import { Repository } from 'typeorm';
import { NotFoundError } from 'rxjs';

@Injectable()
export class PresopuestoService {
  
  constructor(
    @InjectRepository(Presopuesto)
    private readonly PresopuestoRepository: Repository<Presopuesto>,
  ){}
  async create(createPresopuestoDto: CreatePresopuestoDto) {
    const Presopuesto = await this.PresopuestoRepository.create(createPresopuestoDto);
    return await this.PresopuestoRepository.save(Presopuesto)
  }

  async findAll() {
    return await this.PresopuestoRepository.find();
  }

  async findOne(id: string) {
    const presopuesto = await this.PresopuestoRepository.findOne({where: {id}});
    if(!presopuesto){
      throw new NotFoundException(`Presopuesto con id ${id} no fue encontrado`);
    } 
    return presopuesto;
  }

  async update(id: string, updatePresopuestoDto: UpdatePresopuestoDto) {
    const PRESOPUESTO = await this.findOne(id);
    Object.assign(PRESOPUESTO, updatePresopuestoDto);
    return await this.PresopuestoRepository.save(PRESOPUESTO);
  }

  async remove(id: string) {
    const presopuestO = await this.findOne(id);
    await this.PresopuestoRepository.remove(presopuestO)
  }
}
