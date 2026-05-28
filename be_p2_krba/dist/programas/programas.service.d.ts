import { Repository } from 'typeorm';
import { Programa } from './entities/programa.entity';
import { CreateProgramaDto } from './dto/create-programa.dto';
import { UpdateProgramaDto } from './dto/update-programa.dto';
export declare class ProgramasService {
    private programasRepository;
    constructor(programasRepository: Repository<Programa>);
    create(createProgramaDto: CreateProgramaDto): Promise<Programa>;
    findAll(): Promise<Programa[]>;
    findOne(id: number): Promise<Programa>;
    update(id: number, updateProgramaDto: UpdateProgramaDto): Promise<Programa>;
    remove(id: number): Promise<void>;
}
