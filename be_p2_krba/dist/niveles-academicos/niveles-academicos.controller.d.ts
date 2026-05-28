import { NivelesAcademicosService } from './niveles-academicos.service';
export declare class NivelesAcademicosController {
    private readonly nivelesService;
    constructor(nivelesService: NivelesAcademicosService);
    findAll(): Promise<import("./entities/nivel-academico.entity").NivelAcademico[]>;
}
