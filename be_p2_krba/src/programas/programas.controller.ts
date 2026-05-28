import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ProgramasService } from './programas.service';
import { CreateProgramaDto } from './dto/create-programa.dto';
import { UpdateProgramaDto } from './dto/update-programa.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('programas')
@Controller('programas')
export class ProgramasController {
  constructor(private readonly programasService: ProgramasService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo programa' })
  @ApiResponse({ status: 201, description: 'Programa creado exitosamente.' })
  create(@Body() createProgramaDto: CreateProgramaDto) {
    return this.programasService.create(createProgramaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los programas ordenados por nivel académico' })
  findAll() {
    return this.programasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un programa por ID' })
  findOne(@Param('id') id: string) {
    return this.programasService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un programa' })
  update(@Param('id') id: string, @Body() updateProgramaDto: UpdateProgramaDto) {
    return this.programasService.update(+id, updateProgramaDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar lógicamente un programa' })
  remove(@Param('id') id: string) {
    return this.programasService.remove(+id);
  }
}
