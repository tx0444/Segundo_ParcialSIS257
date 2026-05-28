import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NivelAcademico } from './entities/nivel-academico.entity';

@Injectable()
export class NivelesAcademicosService implements OnModuleInit {
  constructor(
    @InjectRepository(NivelAcademico)
    private nivelesRepository: Repository<NivelAcademico>,
  ) {}

  async onModuleInit() {
    const count = await this.nivelesRepository.count();
    if (count === 0) {
      const niveles = [
        { nombre: 'Diplomado', descripcion: 'Programa de postgrado de corta duración' },
        { nombre: 'Especialidad', descripcion: 'Programa de profundización profesional' },
        { nombre: 'Maestría', descripcion: 'Programa de formación académica y de investigación' },
        { nombre: 'Doctorado', descripcion: 'Programa del más alto nivel académico e investigativo' },
      ];
      for (const nivel of niveles) {
        await this.nivelesRepository.save(this.nivelesRepository.create(nivel));
      }
      console.log('Niveles Académicos inicializados correctamente.');
    }
  }

  async findAll(): Promise<NivelAcademico[]> {
    return await this.nivelesRepository.find();
  }
}
