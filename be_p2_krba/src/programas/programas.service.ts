import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Programa } from './entities/programa.entity';
import { CreateProgramaDto } from './dto/create-programa.dto';
import { UpdateProgramaDto } from './dto/update-programa.dto';

@Injectable()
export class ProgramasService {
  constructor(
    @InjectRepository(Programa)
    private programasRepository: Repository<Programa>,
  ) {}

  async create(createProgramaDto: CreateProgramaDto): Promise<Programa> {
    const programa = this.programasRepository.create(createProgramaDto);
    return await this.programasRepository.save(programa);
  }

  async findAll(): Promise<Programa[]> {
    return await this.programasRepository.find({
      relations: { nivelAcademico: true },
      order: {
        nivelAcademico: {
          nombre: 'ASC', // Ordenar por nivel académico
        },
      },
    });
  }

  async findOne(id: number): Promise<Programa> {
    const programa = await this.programasRepository.findOne({
      where: { id },
      relations: { nivelAcademico: true },
    });
    if (!programa) {
      throw new NotFoundException(`Programa con id ${id} no encontrado`);
    }
    return programa;
  }

  async update(id: number, updateProgramaDto: UpdateProgramaDto): Promise<Programa> {
    const programa = await this.findOne(id);
    this.programasRepository.merge(programa, updateProgramaDto);
    return await this.programasRepository.save(programa);
  }

  async remove(id: number): Promise<void> {
    const programa = await this.findOne(id);
    await this.programasRepository.softRemove(programa); // softRemove utiliza deleteDateColumn
  }
}
