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
    estado: string;
    fechaCreacion: Date;
    fechaModificacion: Date;
    fechaEliminacion: Date;
}
