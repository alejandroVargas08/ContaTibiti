import { Injectable } from '@nestjs/common';
import { CreatePresopuestoDto } from './dto/create-presopuesto.dto';
import { UpdatePresopuestoDto } from './dto/update-presopuesto.dto';

@Injectable()
export class PresopuestoService {
  create(createPresopuestoDto: CreatePresopuestoDto) {
    return 'This action adds a new presopuesto';
  }

  findAll() {
    return `This action returns all presopuesto`;
  }

  findOne(id: number) {
    return `This action returns a #${id} presopuesto`;
  }

  update(id: number, updatePresopuestoDto: UpdatePresopuestoDto) {
    return `This action updates a #${id} presopuesto`;
  }

  remove(id: number) {
    return `This action removes a #${id} presopuesto`;
  }
}
