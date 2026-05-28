<template>
  <div class="min-h-screen bg-gray-100">
    <nav class="bg-blue-600 p-4 text-white shadow-md">
      <div class="container mx-auto flex justify-between items-center">
        <h1 class="text-2xl font-bold">Gestión de Postgrado</h1>
        <div>
          <RouterLink to="/" class="hover:underline mr-4">Programas</RouterLink>
          <RouterLink to="/nuevo" class="hover:underline bg-blue-700 px-3 py-2 rounded">Nuevo Programa</RouterLink>
        </div>
      </div>
    </nav>
    <main class="container mx-auto p-4 mt-4">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>
