import { IsString, IsInt, IsNumber, IsDateString, IsIn, IsNotEmpty, MaxLength, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateProgramaDto {
  @ApiProperty({ description: 'ID del nivel académico asociado' })
  @Type(() => Number)
  @IsInt()
  @IsNotEmpty()
  idNivelAcademico: number;

  @ApiProperty({ description: 'Nombre del programa', maxLength: 100 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nombre: string;

  @ApiProperty({ description: 'Descripción detallada del programa', maxLength: 2000 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  descripcion: string;

  @ApiProperty({ description: 'Versión del programa (ej: 1, 2)' })
  @Type(() => Number)
  @IsInt()
  @IsNotEmpty()
  @Min(1)
  version: number;

  @ApiProperty({ description: 'Duración en meses' })
  @Type(() => Number)
  @IsInt()
  @IsNotEmpty()
  @Min(1)
  duracionMeses: number;

  @ApiProperty({ description: 'Costo total del programa en bolivianos (Bs.)' })
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsNotEmpty()
  @Min(0)
  costo: number;

  @ApiProperty({ description: 'Fecha de inicio del programa' })
  @IsDateString()
  @IsNotEmpty()
  fechaInicio: string;

  @ApiProperty({ description: 'Estado actual', enum: ['En Planificación', 'En curso', 'Finalizado'] })
  @IsIn(['En Planificación', 'En curso', 'Finalizado'])
  @IsNotEmpty()
  estado: string;
}
