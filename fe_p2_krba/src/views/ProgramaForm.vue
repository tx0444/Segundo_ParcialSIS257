<template>
  <div class="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto">
    <h2 class="text-xl font-bold mb-4">{{ id ? 'Editar Programa' : 'Nuevo Programa' }}</h2>
    <form @submit.prevent="handleSubmit" class="space-y-4">
      
      <div>
        <label class="block text-sm font-medium text-gray-700">Nivel Académico</label>
        <select v-model="formData.idNivelAcademico" required class="mt-1 block w-full p-2 border rounded">
          <option value="">Seleccione un nivel...</option>
          <option v-for="n in niveles" :key="n.id" :value="n.id">{{ n.nombre }}</option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700">Nombre del Programa</label>
        <input type="text" v-model="formData.nombre" required maxlength="100" class="mt-1 block w-full p-2 border rounded" />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700">Descripción</label>
        <textarea v-model="formData.descripcion" required maxlength="2000" rows="3" class="mt-1 block w-full p-2 border rounded"></textarea>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700">Versión</label>
          <input type="number" v-model.number="formData.version" required min="1" class="mt-1 block w-full p-2 border rounded" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Duración (Meses)</label>
          <input type="number" v-model.number="formData.duracionMeses" required min="1" class="mt-1 block w-full p-2 border rounded" />
        </div>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700">Costo (Bs.)</label>
          <div class="mt-1 flex rounded border overflow-hidden">
            <span class="bg-gray-100 px-3 py-2 text-gray-600 border-r text-sm">Bs.</span>
            <input
              type="number"
              v-model.number="formData.costo"
              required
              min="0"
              step="0.01"
              placeholder="0,00"
              class="block w-full p-2 border-0 focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <p class="mt-1 text-xs text-gray-500">Bolivianos — use punto para decimales (ej: 422.50)</p>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Fecha de Inicio</label>
          <input type="date" v-model="formData.fechaInicio" required class="mt-1 block w-full p-2 border rounded" />
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700">Estado</label>
        <select v-model="formData.estado" required class="mt-1 block w-full p-2 border rounded">
          <option value="En Planificación">En Planificación</option>
          <option value="En curso">En curso</option>
          <option value="Finalizado">Finalizado</option>
        </select>
      </div>

      <div class="flex justify-end gap-2 pt-4">
        <button type="button" @click="router.push('/')" class="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400">Cancelar</button>
        <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Guardar</button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { api, programasUrl, nivelesUrl } from '../api/client'

const router = useRouter()
const route = useRoute()
const id = route.params.id

const niveles = ref<any[]>([])
const formData = ref({
  idNivelAcademico: '',
  nombre: '',
  descripcion: '',
  version: 1,
  duracionMeses: 1,
  costo: 0,
  fechaInicio: '',
  estado: 'En Planificación'
})

const fetchNiveles = async () => {
  try {
    const res = await api.get(nivelesUrl)
    niveles.value = res.data
    if (res.data.length > 0 && !id) {
      formData.value.idNivelAcademico = res.data[0].id
    }
  } catch (error) {
    console.error(error)
  }
}

const fetchPrograma = async () => {
  try {
    const res = await api.get(`${programasUrl}/${id}`)
    const data = res.data
    formData.value = {
      idNivelAcademico: Number(data.nivelAcademico?.id ?? data.idNivelAcademico),
      nombre: data.nombre,
      descripcion: data.descripcion,
      version: data.version,
      duracionMeses: data.duracionMeses,
      costo: Number(data.costo),
      fechaInicio: data.fechaInicio.split('T')[0],
      estado: data.estado
    }
  } catch (error) {
    console.error(error)
  }
}

function toNumber(value: unknown): number {
  if (typeof value === 'number') return value
  const normalized = String(value ?? '').replace(',', '.')
  return Number(normalized)
}

function buildPayload() {
  const costo = toNumber(formData.value.costo)
  if (Number.isNaN(costo) || costo < 0) {
    throw new Error('El costo en Bs. debe ser un número válido (use punto decimal, ej: 422.50)')
  }
  return {
    idNivelAcademico: Number(formData.value.idNivelAcademico),
    nombre: formData.value.nombre.trim(),
    descripcion: formData.value.descripcion.trim(),
    version: Number(formData.value.version),
    duracionMeses: Number(formData.value.duracionMeses),
    costo,
    fechaInicio: formData.value.fechaInicio,
    estado: formData.value.estado,
  }
}

const handleSubmit = async () => {
  try {
    const payload = buildPayload()
    if (id) {
      await api.patch(`${programasUrl}/${id}`, payload)
    } else {
      await api.post(programasUrl, payload)
    }
    router.push('/')
  } catch (error: unknown) {
    console.error('Error saving data', error)
    if (error instanceof Error && !('response' in error)) {
      alert(error.message)
      return
    }
    const axiosError = error as { response?: { data?: { message?: string | string[] } } }
    const msg = axiosError.response?.data?.message
    const text = Array.isArray(msg) ? msg.join('\n') : msg
    alert(text || 'Error al guardar el programa')
  }
}

onMounted(() => {
  fetchNiveles()
  if (id) {
    fetchPrograma()
  }
})
</script>
