import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosModule } from './usuarios/usuarios.module';
import { FincasModule } from './fincas/fincas.module';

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
      synchronize: true, // Mas adelante de cuadro esto
    }),
    UsuariosModule,
    FincasModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}