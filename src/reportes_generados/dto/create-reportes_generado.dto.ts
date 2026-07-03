import { IsDate, IsEnum, IsNotEmpty, IsString } from "class-validator";
import { TipoReporte } from "../entities/reportes_generado.entity";


export class CreateReportesGeneradoDto {
    @IsNotEmpty()
    @IsEnum(TipoReporte)
    tipo!: TipoReporte;

    @IsNotEmpty()
    @IsDate()
    fecha_generacion!: Date;

    @IsNotEmpty()
    @IsString()
    rango_fechas!: string;

}
