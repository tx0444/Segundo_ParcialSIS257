import { OnModuleInit } from '@nestjs/common';
import { NivelAcademico } from './entities/nivel-academico.entity';
import { Repository } from 'typeorm';
export declare class NivelesAcademicosService implements OnModuleInit {
    private readonly nivelesAcademicosRepository;
    constructor(nivelesAcademicosRepository: Repository<NivelAcademico>);
    onModuleInit(): Promise<void>;
    findAll(): Promise<NivelAcademico[]>;
}
