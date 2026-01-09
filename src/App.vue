<template>
  <div 
    :class="[isDark ? 'bg-[#121212]' : 'bg-[#F5F5F5]']"
    class="min-h-screen py-8 px-4 sm:px-8 transition-colors duration-500"
  >
    <div class="max-w-6xl mx-auto">
      
      <header class="text-center mb-10">
        <h1 
          :class="[isDark ? 'text-gray-600' : 'text-gray-400']"
          class="text-[11px] font-bold tracking-[0.4em] uppercase transition-colors duration-500"
        >
          NERDS — Management System
        </h1>
      </header>

      <main class="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8 items-start">
        
        <div class="w-full sticky lg:top-8">
          <MemberForm />
        </div>

        <div class="w-full">
          <MemberList />
        </div>

      </main>

      <footer class="mt-20 text-center">
        <p 
          :class="[isDark ? 'text-gray-700' : 'text-gray-300']"
          class="text-[10px] font-medium uppercase tracking-widest transition-colors duration-500"
        >
          UFC — Campus Russas 2026
        </p>
      </footer>

    </div>
  </div>
</template>

<script setup>
import MemberForm from './components/MemberForm.vue'
import MemberList from './components/MemberList.vue'
import { useTheme } from './composables/useTheme'

const { isDark } = useTheme()
</script>

<style>
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: #8883;
  border-radius: 10px;
}
::-webkit-scrollbar-thumb:hover {
  background: #8885;
}
</style>