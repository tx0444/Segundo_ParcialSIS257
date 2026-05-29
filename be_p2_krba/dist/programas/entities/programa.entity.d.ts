import { NivelAcademico } from '../../niveles-academicos/entities/nivel-academico.entity';
export declare class Programa {
    id: number;
    idNivelAcademico: number;
    nivelAcademico: NivelAcademico;
    nombre: string;
    descripcion: string;
    version: number;
    duracionMeses: number;
    costo: number;
    fechaInicio: Date;
    areaConocimiento: string;
    estado: string;
    fechaCreacion: Date;
    fechaModicicaion: Date;
    fechaEliminacion: Date;
}
