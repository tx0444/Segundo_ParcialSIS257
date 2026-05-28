import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { NivelAcademico } from '../../niveles-academicos/entities/nivel-academico.entity';

@Entity('programas')
export class Programa {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'id_nivel_academico', type: 'int', nullable: false })
  idNivelAcademico: number;

  @ManyToOne(() => NivelAcademico, (nivel) => nivel.programas)
  @JoinColumn({ name: 'id_nivel_academico' })
  nivelAcademico: NivelAcademico;

  @Column({ type: 'varchar', length: 100, nullable: false })
  nombre: string;

  @Column({ type: 'varchar', length: 2000, nullable: false })
  descripcion: string;

  @Column({ type: 'int', nullable: false })
  version: number;

  @Column({ name: 'duracion_meses', type: 'int', nullable: false })
  duracionMeses: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  costo: number;

  @Column({ name: 'fecha_inicio', type: 'date', nullable: false })
  fechaInicio: Date;

  @Column({
    type: 'enum',
    enum: ['En Planificación', 'En curso', 'Finalizado'],
    nullable: false,
  })
  estado: string;

  @CreateDateColumn({ name: 'fecha_creacion' })
  fechaCreacion: Date;

  @UpdateDateColumn({ name: 'fecha_modificacion' })
  fechaModificacion: Date;

  @DeleteDateColumn({ name: 'fecha_eliminacion' })
  fechaEliminacion: Date;
}
