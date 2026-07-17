import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Role } from './entities/role.entity';
import { Repository } from 'typeorm';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>
  ){}

  async create(createRoleDto: CreateRoleDto) {
    const Roles = await this.roleRepository.create(createRoleDto);
    return await this.roleRepository.save(Roles);
  }

  async findAll() {
    return await this.roleRepository.find();
  }

  async findOne(id: string) {
    const Roles = await this.roleRepository.findOne({where: {id}});

    if (!Roles){
      throw new NotFoundException(`El rol con id ${id} no fue encontrado`)
    }
    return Roles;
  }

  async update(id: string, updateRoleDto: UpdateRoleDto) {
    const Roles = await this.findOne(id);
    Object.assign(Roles, updateRoleDto);
    return await this.roleRepository.save(Roles);
  }

  async remove(id: string) {
    const Rol = await this.findOne(id);
    await this.roleRepository.remove(Rol)
  }
}
