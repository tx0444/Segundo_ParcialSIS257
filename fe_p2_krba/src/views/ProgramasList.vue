<template>
  <div class="bg-white p-6 rounded-lg shadow-md">
    <h2 class="text-xl font-bold mb-4">Listado de Programas</h2>
    <div class="overflow-x-auto">
      <table class="min-w-full bg-white border">
        <thead class="bg-gray-200">
          <tr>
            <th class="py-2 px-4 border">ID</th>
            <th class="py-2 px-4 border">Nivel</th>
            <th class="py-2 px-4 border">Nombre</th>
            <th class="py-2 px-4 border">Versión</th>
            <th class="py-2 px-4 border">Duración (Meses)</th>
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
            <td class="py-2 px-4 border">{{ prog.version }}</td>
            <td class="py-2 px-4 border">{{ prog.duracionMeses }}</td>
            <td class="py-2 px-4 border">{{ formatBs(prog.costo) }}</td>
            <td class="py-2 px-4 border">
              <span :class="[
                'px-2 py-1 rounded text-sm',
                prog.estado === 'En curso' ? 'bg-green-200 text-green-800' :
                prog.estado === 'Finalizado' ? 'bg-gray-200 text-gray-800' :
                'bg-yellow-200 text-yellow-800'
              ]">
                {{ prog.estado }}
              </span>
            </td>
            <td class="py-2 px-4 border flex justify-center gap-2">
              <RouterLink :to="`/editar/${prog.id}`" class="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">
                Editar
              </RouterLink>
              <button @click="handleDelete(prog.id)" class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                Eliminar
              </button>
            </td>
          </tr>
          <tr v-if="programas.length === 0">
            <td colspan="8" class="py-4 text-center text-gray-500">No hay programas registrados.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { api, programasUrl } from '../api/client'
import { formatBs } from '../utils/currency'

const programas = ref<any[]>([])

const fetchProgramas = async () => {
  try {
    const response = await api.get(programasUrl)
    programas.value = response.data
  } catch (error) {
    console.error('Error fetching programas', error)
  }
}

const handleDelete = async (id: number) => {
  if (window.confirm('¿Estás seguro de eliminar este programa?')) {
    try {
      await api.delete(`${programasUrl}/${id}`)
      fetchProgramas()
    } catch (error) {
      console.error('Error deleting', error)
    }
  }
}

onMounted(() => {
  fetchProgramas()
})
</script>
