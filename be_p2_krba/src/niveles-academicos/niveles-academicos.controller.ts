import { Controller, Get } from '@nestjs/common';
import { NivelesAcademicosService } from './niveles-academicos.service';

@Controller('niveles-academicos')
export class NivelesAcademicosController {
  constructor(private readonly nivelesAcademicosService: NivelesAcademicosService) {}

  @Get()
  findAll() {
    return this.nivelesAcademicosService.findAll();
  }
}
