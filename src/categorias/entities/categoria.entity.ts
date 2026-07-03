import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('Categoria')
export class Categoria {

    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({type: 'varchar'})
    nombre!: string; 
}