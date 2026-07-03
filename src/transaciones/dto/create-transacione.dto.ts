import { IsBoolean, IsDate, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { TipoTransaccion } from "../entities/transacione.entity";


export class CreateTransacioneDto {
    @IsNotEmpty()
    @IsEnum(TipoTransaccion)
    tipo!: TipoTransaccion;

    @IsNotEmpty()
    @IsNumber()
    monto!: number;

    @IsNotEmpty()
    @IsDate()
    fecha!: Date;

    @IsNotEmpty()
    @IsString()
    descripcion!: string;

    @IsOptional()
    @IsString()
    comprobante_url!: string;

    @IsNotEmpty()
    @IsBoolean()
    es_recurrente!: boolean;

}
