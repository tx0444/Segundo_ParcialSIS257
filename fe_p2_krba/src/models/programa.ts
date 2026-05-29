import type { NivelAcademico } from '@/models/nivel-academico'

export interface Programa {
  id: number
  idNivelAcademico: number
  nivelAcademico?: NivelAcademico
  nombre: string
  descripcion: string
  version: number
  duracionMeses: number
  costo: number
  fechaInicio: string
  areaConocimiento: string
  estado: string
}
