import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
export enum TipoReporte{
    BALANCE = 'balance',
    ESTADO_RESULTADO = 'estado_resultado',
}

@Entity()

export class ReportesGenerado {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({type: 'enum', enum:TipoReporte})
    tipo!: TipoReporte;

    @Column({ type: 'timestamp' })
    fecha_generacion!: Date;

    @Column({type: 'varchar'})
    rango_fechas!: string;
}
