<script setup lang="ts">
import ProgramaList from '@/components/programa/ProgramaList.vue'
import ProgramaSave from '@/components/programa/ProgramaSave.vue'
import type { Programa } from '@/models/programa'
import { ref } from 'vue'

const mostrarDialog = ref(false)
const programaListRef = ref<InstanceType<typeof ProgramaList> | null>(null)
const programaEdit = ref<Programa | null>(null)

function handleCreate() {
  programaEdit.value = null
  mostrarDialog.value = true
}

function handleEdit(programa: Programa) {
  programaEdit.value = programa
  mostrarDialog.value = true
}

function handleCloseDialog() {
  mostrarDialog.value = false
}

function handleGuardar() {
  programaListRef.value?.obtenerLista()
}
</script>

<template>
  <div>
    <div class="flex justify-between items-center">
      <h2 class="text-xl font-bold">Programas de postgrado</h2>
      <button
        type="button"
        class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        @click="handleCreate"
      >
        Crear nuevo
      </button>
    </div>
    <ProgramaList ref="programaListRef" @edit="handleEdit" />
    <ProgramaSave
      :mostrar="mostrarDialog"
      :programa="programaEdit ?? ({} as Programa)"
      :modo-edicion="!!programaEdit"
      @guardar="handleGuardar"
      @close="handleCloseDialog"
    />
  </div>
</template>
