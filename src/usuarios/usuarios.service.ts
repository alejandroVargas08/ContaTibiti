import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity';
import { Repository } from 'typeorm';



@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly UsuarioRepository: Repository<Usuario>,
  ){}

  async create(createUsuarioDto: CreateUsuarioDto){
    const Usuario = await this.UsuarioRepository.create(createUsuarioDto);
    return await this.UsuarioRepository.save(Usuario);
  }

  async findAll() {
    return await this.UsuarioRepository.find();
  }

  async findOne(id: string) {
    const Usuario = await this.UsuarioRepository.findOne({ where: { id } });
    if (!Usuario) {
      throw new NotFoundException(`Usuario con id ${id} no fue encontrado`);
    }
    return Usuario;
  }
  
  async update(id: string, updateUsuarioDto: UpdateUsuarioDto) {
    const Usuario = await this.findOne(id);
    Object.assign(Usuario, updateUsuarioDto);
    return await this.UsuarioRepository.save(Usuario);
  }

  async remove(id: string) {
    const Usuario = await this.findOne(id);
    await this.UsuarioRepository.remove(Usuario)
  }
}
