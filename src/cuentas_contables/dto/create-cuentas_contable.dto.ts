import { IsEnum, IsNotEmpty, IsString } from "class-validator";
import { TipoCuenta } from "../entities/cuentas_contable.entity";


export class CreateCuentasContableDto {
    @IsNotEmpty()
    @IsString()
    nombre!: string;

    @IsNotEmpty()
    @IsEnum(TipoCuenta)
    tipo!: TipoCuenta;
}
