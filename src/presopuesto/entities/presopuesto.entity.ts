import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity()

export class Presopuesto {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({type: 'decimal'})
    monto_limite!: number;

    @Column({type: 'varchar'})
    periodo!: string;
}
