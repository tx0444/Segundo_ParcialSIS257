<script setup lang="ts">
import type { Programa } from '@/models/programa'
import http from '@/plugins/axios'
import { formatBs } from '@/utils/currency'
import { onMounted, ref } from 'vue'

const ENDPOINT = 'programas'
const programas = ref<Programa[]>([])
const emit = defineEmits(['edit'])

async function obtenerLista() {
  programas.value = await http.get(ENDPOINT).then((response) => response.data)
}

async function eliminar(id: number) {
  if (!window.confirm('¿Estas seguro de eliminar este programa?')) return
  await http.delete(`${ENDPOINT}/${id}`)
  await obtenerLista()
}

function emitirEdicion(programa: Programa) {
  emit('edit', programa)
}

onMounted(() => {
  obtenerLista()
})

defineExpose({ obtenerLista })
</script>

<template>
  <div class="bg-white p-6 rounded-lg shadow-md mt-4">
    <div class="overflow-x-auto">
      <table class="min-w-full bg-white border">
        <thead class="bg-gray-200">
          <tr>
            <th class="py-2 px-4 border">ID</th>
            <th class="py-2 px-4 border">Nivel</th>
            <th class="py-2 px-4 border">Nombre</th>
            <th class="py-2 px-4 border">Area</th>
            <th class="py-2 px-4 border">Version</th>
            <th class="py-2 px-4 border">Duracion (Meses)</th>
            <th class="py-2 px-4 border">Costo (Bs.)</th>
            <th class="py-2 px-4 border">Estado</th>
            <th class="py-2 px-4 border">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="prog in programas" :key="prog.id" class="hover:bg-gray-50 text-center">
            <td class="py-2 px-4 border">{{ prog.id }}</td>
            <td class="py-2 px-4 border">{{ prog.nivelAcademico?.nombre }}</td>
            <td class="py-2 px-4 border">{{ prog.nombre }}</td>
            <td class="py-2 px-4 border">{{ prog.areaConocimiento }}</td>
            <td class="py-2 px-4 border">{{ prog.version }}</td>
            <td class="py-2 px-4 border">{{ prog.duracionMeses }}</td>
            <td class="py-2 px-4 border">{{ formatBs(prog.costo) }}</td>
            <td class="py-2 px-4 border">
              <span
                :class="[
                  'px-2 py-1 rounded text-sm',
                  prog.estado === 'En curso'
                    ? 'bg-green-200 text-green-800'
                    : prog.estado === 'Finalizado'
                      ? 'bg-gray-200 text-gray-800'
                      : 'bg-yellow-200 text-yellow-800',
                ]"
              >
                {{ prog.estado }}
              </span>
            </td>
            <td class="py-2 px-4 border flex justify-center gap-2">
              <button
                type="button"
                class="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                @click="emitirEdicion(prog)"
              >
                Editar
              </button>
              <button
                type="button"
                class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                @click="eliminar(prog.id)"
              >
                Eliminar
              </button>
            </td>
          </tr>
          <tr v-if="programas.length === 0">
            <td colspan="9" class="py-4 text-center text-gray-500">No hay programas registrados.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
