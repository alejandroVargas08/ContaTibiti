import { IsNotEmpty, IsNumber, IsString } from "class-validator";



export class CreatePresopuestoDto {
    @IsNotEmpty()
    @IsNumber()
    monto_limite!: number;

    @IsNotEmpty()
    @IsString()
    periodo!: string;
}
