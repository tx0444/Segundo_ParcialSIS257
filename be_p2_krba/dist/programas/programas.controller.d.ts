import { ProgramasService } from './programas.service';
import { CreateProgramaDto } from './dto/create-programa.dto';
import { UpdateProgramaDto } from './dto/update-programa.dto';
export declare class ProgramasController {
    private readonly programasService;
    constructor(programasService: ProgramasService);
    create(createProgramaDto: CreateProgramaDto): Promise<import("./entities/programa.entity").Programa>;
    findAll(): Promise<import("./entities/programa.entity").Programa[]>;
    findOne(id: string): Promise<import("./entities/programa.entity").Programa>;
    update(id: string, updateProgramaDto: UpdateProgramaDto): Promise<import("./entities/programa.entity").Programa>;
    remove(id: string): Promise<import("./entities/programa.entity").Programa>;
}
