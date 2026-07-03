import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
export enum TipoCuenta {
  ACTIVO     = 'activo',
  PASIVO     = 'pasivo',
  PATRIMONIO = 'patrimonio',
  INGRESO    = 'ingreso',
  GASTO      = 'gasto',
}

@Entity()

export class CuentasContable {
    
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({type: 'varchar'})
    nombre!: string;

    @Column({type: 'enum', enum: TipoCuenta})
    tipo!: TipoCuenta;
}
