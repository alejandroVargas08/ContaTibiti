import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
export enum TipoTransaccion {
  INGRESO = 'ingreso',
  EGRESO  = 'egreso',
}

@Entity()

export class Transacione {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({type: 'enum', enum: TipoTransaccion})
    tipo!: TipoTransaccion;

    @Column({type: 'decimal'})
    monto!: number;
    
    @Column({type: 'date'})
    fecha!: Date;
    
    @Column({type: 'text'})
    descripcion!: string;

    @Column({type: 'varchar', nullable: true})
    comprobante_url!: string;

    @Column({type: 'boolean'})
    es_recurrente!: boolean;
}
