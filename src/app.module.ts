import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosModule } from './usuarios/usuarios.module';
import { RolesModule } from './roles/roles.module';
import { CuentasContablesModule } from './cuentas_contables/cuentas_contables.module';
import { TransacionesModule } from './transaciones/transaciones.module';
import { PresopuestoModule } from './presopuesto/presopuesto.module';
import { ReportesGeneradosModule } from './reportes_generados/reportes_generados.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'contatibiti',
      password: 'contatibiti123',
      database: 'contatibiti',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, //Lo que necestiamos alla en DataGrip
    }),
    UsuariosModule,
    RolesModule,
    CuentasContablesModule,
    TransacionesModule,
    PresopuestoModule,
    ReportesGeneradosModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}