import { IsNotEmpty, IsString } from "class-validator";



export class CreateUsuarioDto {
    @IsNotEmpty()
    @IsString()
    nombre!: string;

    @IsNotEmpty()
    @IsString()
    correo!: string;

    @IsNotEmpty()
    @IsString()
    contraseña!: string;
}
