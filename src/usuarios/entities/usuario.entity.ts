import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()

export class Usuario {

    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({type: 'varchar'})
    nombre!: string;

    @Column({type: 'varchar'})
    correo!: string;

    @Column({type: 'varchar'})
    contraseña!: string;

}
