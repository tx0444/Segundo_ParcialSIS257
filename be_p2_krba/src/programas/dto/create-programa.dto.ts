import { ApiProperty } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsDateString,
  IsDefined,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateProgramaDto {
  @ApiProperty()
  @IsDefined({ message: 'El id del nivel academico es obligatorio' })
  @Type(() => Number)
  @IsInt({ message: 'El id del nivel academico debe ser un numero entero' })
  @Min(1, { message: 'El id del nivel academico debe ser un numero entero positivo' })
  readonly idNivelAcademico: number;

  @ApiProperty()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @IsString({ message: 'El nombre debe ser una cadena de texto' })
  @MaxLength(100, { message: 'El nombre no puede tener mas de 100 caracteres' })
  @Transform(({ value }): string | undefined => (typeof value === 'string' ? value.trim() : value))
  readonly nombre: string;

  @ApiProperty()
  @IsNotEmpty({ message: 'La descripcion es obligatoria' })
  @IsString({ message: 'La descripcion debe ser una cadena de texto' })
  @MaxLength(2000, { message: 'La descripcion no puede tener mas de 2000 caracteres' })
  @Transform(({ value }): string | undefined => (typeof value === 'string' ? value.trim() : value))
  readonly descripcion: string;

  @ApiProperty()
  @IsDefined({ message: 'La version es obligatoria' })
  @Type(() => Number)
  @IsInt({ message: 'La version debe ser un numero entero' })
  @Min(1, { message: 'La version debe ser un numero entero positivo' })
  readonly version: number;

  @ApiProperty()
  @IsDefined({ message: 'La duracion en meses es obligatoria' })
  @Type(() => Number)
  @IsInt({ message: 'La duracion en meses debe ser un numero entero' })
  @Min(1, { message: 'La duracion en meses debe ser un numero entero positivo' })
  readonly duracionMeses: number;

  @ApiProperty()
  @IsDefined({ message: 'El costo es obligatorio' })
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'El costo debe ser un numero valido' })
  @Min(0, { message: 'El costo no puede ser negativo' })
  readonly costo: number;

  @ApiProperty()
  @IsNotEmpty({ message: 'La fecha de inicio es obligatoria' })
  @IsDateString({}, { message: 'La fecha de inicio no es valida' })
  readonly fechaInicio: string;

  @ApiProperty({ enum: ['Derecho', 'Educacion', 'Ingenieria', 'Salud'] })
  @IsNotEmpty({ message: 'El area de conocimiento es obligatoria' })
  @IsIn(['Derecho', 'Educacion', 'Ingenieria', 'Salud'], {
    message: 'El area de conocimiento no es valida',
  })
  readonly areaConocimiento: string;

  @ApiProperty({ enum: ['En Planificación', 'En curso', 'Finalizado'] })
  @IsNotEmpty({ message: 'El estado es obligatorio' })
  @IsIn(['En Planificación', 'En curso', 'Finalizado'], { message: 'El estado no es valido' })
  readonly estado: string;
}
