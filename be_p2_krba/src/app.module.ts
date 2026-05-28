import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NivelesAcademicosModule } from './niveles-academicos/niveles-academicos.module';
import { ProgramasModule } from './programas/programas.module';

@Module({
  imports: [
    ConfigModule.forRoot(), // Carga el archivo .env
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      autoLoadEntities: true,
      synchronize: true, // Automáticamente sincroniza las entidades con la base de datos (ideal para desarrollo)
    }),
    NivelesAcademicosModule,
    ProgramasModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
