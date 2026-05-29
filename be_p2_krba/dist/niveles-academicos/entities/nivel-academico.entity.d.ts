import { Programa } from '../../programas/entities/programa.entity';
export declare class NivelAcademico {
    id: number;
    nombre: string;
    descripcion: string;
    fechaCreacion: Date;
    fechaModicicaion: Date;
    fechaEliminacion: Date;
    programas: Programa[];
}
