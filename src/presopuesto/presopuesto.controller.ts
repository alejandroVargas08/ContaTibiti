import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PresopuestoService } from './presopuesto.service';
import { CreatePresopuestoDto } from './dto/create-presopuesto.dto';
import { UpdatePresopuestoDto } from './dto/update-presopuesto.dto';

@Controller('presopuesto')
export class PresopuestoController {
  constructor(private readonly presopuestoService: PresopuestoService) {}

  @Post()
  create(@Body() createPresopuestoDto: CreatePresopuestoDto) {
    return this.presopuestoService.create(createPresopuestoDto);
  }

  @Get()
  findAll() {
    return this.presopuestoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.presopuestoService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePresopuestoDto: UpdatePresopuestoDto) {
    return this.presopuestoService.update(+id, updatePresopuestoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.presopuestoService.remove(+id);
  }
}
