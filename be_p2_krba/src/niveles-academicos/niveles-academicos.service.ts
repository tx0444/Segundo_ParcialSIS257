import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { NivelAcademico } from './entities/nivel-academico.entity';
import { Repository } from 'typeorm';

@Injectable()
export class NivelesAcademicosService implements OnModuleInit {
  constructor(
    @InjectRepository(NivelAcademico)
    private readonly nivelesAcademicosRepository: Repository<NivelAcademico>,
  ) {}

  async onModuleInit() {
    const count = await this.nivelesAcademicosRepository.count();
    if (count === 0) {
      const niveles = [
        { nombre: 'Diplomado', descripcion: 'Programa de postgrado de corta duración' },
        { nombre: 'Especialidad', descripcion: 'Programa de profundización profesional' },
        { nombre: 'Maestría', descripcion: 'Programa de formación académica y de investigación' },
        { nombre: 'Doctorado', descripcion: 'Programa del más alto nivel académico e investigativo' },
      ];
      for (const nivel of niveles) {
        await this.nivelesAcademicosRepository.save(this.nivelesAcademicosRepository.create(nivel));
      }
      console.log('Niveles academicos inicializados correctamente.');
    }
  }

  async findAll(): Promise<NivelAcademico[]> {
    return this.nivelesAcademicosRepository.find({ order: { nombre: 'ASC' } });
  }
}
