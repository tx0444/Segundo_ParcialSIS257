import { NivelesAcademicosService } from './niveles-academicos.service';
export declare class NivelesAcademicosController {
    private readonly nivelesAcademicosService;
    constructor(nivelesAcademicosService: NivelesAcademicosService);
    findAll(): Promise<import("./entities/nivel-academico.entity").NivelAcademico[]>;
}
