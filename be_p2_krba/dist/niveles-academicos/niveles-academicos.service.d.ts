import { OnModuleInit } from '@nestjs/common';
import { Repository } from 'typeorm';
import { NivelAcademico } from './entities/nivel-academico.entity';
export declare class NivelesAcademicosService implements OnModuleInit {
    private nivelesRepository;
    constructor(nivelesRepository: Repository<NivelAcademico>);
    onModuleInit(): Promise<void>;
    findAll(): Promise<NivelAcademico[]>;
}
