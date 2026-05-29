<script setup lang="ts">
import type { NivelAcademico } from '@/models/nivel-academico'
import type { Programa } from '@/models/programa'
import http from '@/plugins/axios'
import { computed, onMounted, ref, watch } from 'vue'

const ENDPOINT = 'programas'
const ENDPOINT_NIVELES = 'niveles-academicos'

const props = defineProps({
  mostrar: Boolean,
  programa: {
    type: Object as () => Programa,
    default: () => ({}) as Programa,
  },
  modoEdicion: Boolean,
})

const emit = defineEmits(['guardar', 'close'])

const niveles = ref<NivelAcademico[]>([])

const dialogVisible = computed({
  get: () => props.mostrar,
  set: (value) => {
    if (!value) emit('close')
  },
})

const programa = ref<Partial<Programa>>({})

watch(
  () => props.programa,
  (newVal) => {
    programa.value = {
      ...newVal,
      idNivelAcademico: Number(newVal?.nivelAcademico?.id ?? newVal?.idNivelAcademico ?? ''),
      fechaInicio: newVal?.fechaInicio ? String(newVal.fechaInicio).split('T')[0] : '',
      costo: Number(newVal?.costo ?? 0),
      areaConocimiento: newVal?.areaConocimiento ?? '',
      estado: newVal?.estado ?? 'En Planificación',
      version: newVal?.version ?? 1,
      duracionMeses: newVal?.duracionMeses ?? 1,
    }
  },
  { immediate: true },
)

async function obtenerNiveles() {
  niveles.value = await http.get(ENDPOINT_NIVELES).then((response) => response.data)
  if (!props.modoEdicion && niveles.value.length > 0 && !programa.value.idNivelAcademico) {
    programa.value.idNivelAcademico = niveles.value[0].id
  }
}

function toNumber(value: unknown): number {
  if (typeof value === 'number') return value
  const normalized = String(value ?? '').replace(',', '.')
  return Number(normalized)
}

async function handleSave() {
  try {
    const costo = toNumber(programa.value.costo)
    const body = {
      idNivelAcademico: Number(programa.value.idNivelAcademico),
      nombre: String(programa.value.nombre ?? '').trim(),
      descripcion: String(programa.value.descripcion ?? '').trim(),
      version: Number(programa.value.version),
      duracionMeses: Number(programa.value.duracionMeses),
      costo,
      fechaInicio: programa.value.fechaInicio,
      areaConocimiento: programa.value.areaConocimiento,
      estado: programa.value.estado,
    }
    if (props.modoEdicion) {
      await http.patch(`${ENDPOINT}/${programa.value.id}`, body)
    } else {
      await http.post(ENDPOINT, body)
    }
    emit('guardar')
    programa.value = {}
    dialogVisible.value = false
  } catch (error: unknown) {
    const axiosError = error as { response?: { data?: { message?: string | string[] } } }
    const msg = axiosError.response?.data?.message
    const text = Array.isArray(msg) ? msg.join('\n') : msg
    alert(text || 'Error al guardar el programa')
  }
}

onMounted(() => {
  obtenerNiveles()
})
</script>

<template>
  <div v-if="dialogVisible" class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
    <div class="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
      <h3 class="text-lg font-bold mb-4">{{ props.modoEdicion ? 'Editar programa' : 'Nuevo programa' }}</h3>
      <form class="space-y-4" @submit.prevent="handleSave">
        <div>
          <label class="block text-sm font-medium text-gray-700">Nivel academico</label>
          <select
            v-model="programa.idNivelAcademico"
            required
            class="mt-1 block w-full p-2 border rounded"
          >
            <option value="">Seleccione un nivel...</option>
            <option v-for="n in niveles" :key="n.id" :value="n.id">{{ n.nombre }}</option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">Nombre del programa</label>
          <input
            v-model="programa.nombre"
            type="text"
            required
            maxlength="100"
            class="mt-1 block w-full p-2 border rounded"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">Descripcion</label>
          <textarea
            v-model="programa.descripcion"
            required
            maxlength="2000"
            rows="3"
            class="mt-1 block w-full p-2 border rounded"
          />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700">Version</label>
            <input
              v-model.number="programa.version"
              type="number"
              required
              min="1"
              class="mt-1 block w-full p-2 border rounded"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700">Duracion (meses)</label>
            <input
              v-model.number="programa.duracionMeses"
              type="number"
              required
              min="1"
              class="mt-1 block w-full p-2 border rounded"
            />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700">Costo (Bs.)</label>
            <input
              v-model.number="programa.costo"
              type="number"
              required
              min="0"
              step="0.01"
              class="mt-1 block w-full p-2 border rounded"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700">Fecha de inicio</label>
            <input
              v-model="programa.fechaInicio"
              type="date"
              required
              class="mt-1 block w-full p-2 border rounded"
            />
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">Area de conocimiento</label>
          <select v-model="programa.areaConocimiento" required class="mt-1 block w-full p-2 border rounded">
            <option value="">Seleccione un area...</option>
            <option value="Derecho">Derecho</option>
            <option value="Educacion">Educacion</option>
            <option value="Ingenieria">Ingenieria</option>
            <option value="Salud">Salud</option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">Estado</label>
          <select v-model="programa.estado" required class="mt-1 block w-full p-2 border rounded">
            <option value="En Planificación">En Planificación</option>
            <option value="En curso">En curso</option>
            <option value="Finalizado">Finalizado</option>
          </select>
        </div>

        <div class="flex justify-end gap-2 pt-2">
          <button type="button" class="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400" @click="dialogVisible = false">
            Cancelar
          </button>
          <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Guardar
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
