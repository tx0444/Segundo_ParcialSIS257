import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { NivelAcademico } from '../../niveles-academicos/entities/nivel-academico.entity';

@Entity('programas')
export class Programa {
  @PrimaryGeneratedColumn('identity')
  id: number;

  @Column('integer', { name: 'id_nivel_academico' })
  idNivelAcademico: number;

  @ManyToOne(() => NivelAcademico, nivel => nivel.programas)
  @JoinColumn({ name: 'id_nivel_academico', referencedColumnName: 'id' })
  nivelAcademico: NivelAcademico;

  @Column('varchar', { length: 100 })
  nombre: string;

  @Column('varchar', { length: 2000 })
  descripcion: string;

  @Column('integer')
  version: number;

  @Column('integer', { name: 'duracion_meses' })
  duracionMeses: number;

  @Column('decimal', { precision: 10, scale: 2 })
  costo: number;

  @Column('date', { name: 'fecha_inicio' })
  fechaInicio: Date;

  @Column('varchar', { length: 15, name: 'area_conocimiento', default: 'Derecho' })
  areaConocimiento: string;

  @Column('varchar', { length: 20, default: 'En Planificación' })
  estado: string;

  @CreateDateColumn({ name: 'fecha_creacion' })
  fechaCreacion: Date;

  @UpdateDateColumn({ name: 'fecha_modificacion' })
  fechaModicicaion: Date;

  @DeleteDateColumn({ name: 'fecha_eliminacion' })
  fechaEliminacion: Date;
}
