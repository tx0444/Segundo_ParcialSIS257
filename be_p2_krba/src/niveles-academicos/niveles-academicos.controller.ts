import { Controller, Get } from '@nestjs/common';
import { NivelesAcademicosService } from './niveles-academicos.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('niveles-academicos')
@Controller('niveles-academicos')
export class NivelesAcademicosController {
  constructor(private readonly nivelesService: NivelesAcademicosService) {}

  @Get()
  @ApiOperation({ summary: 'Obtener todos los niveles académicos' })
  findAll() {
    return this.nivelesService.findAll();
  }
}
