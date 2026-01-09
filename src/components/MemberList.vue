<template>
  <section class="space-y-6">
    <div class="relative group">
      <input 
        v-model="searchQuery" 
        type="text" 
        placeholder="Pesquisar membros..." 
        :class="[
          isDark 
            ? 'bg-[#1A1A1A]/60 text-gray-200 placeholder-gray-600 focus:ring-gray-800' 
            : 'bg-white/60 text-gray-900 placeholder-gray-400 focus:ring-gray-200'
        ]"
        class="w-full backdrop-blur-md border-none rounded-2xl p-4 pl-12 text-sm shadow-sm outline-none transition-all duration-500 focus:ring-2" 
      />
      <span 
        :class="[isDark ? 'text-gray-600' : 'text-gray-300']"
        class="absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-500"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke-width="2" />
        </svg>
      </span>
    </div>

    <div 
      class="space-y-3 overflow-y-auto pr-2 custom-scroll"
      style="max-height: calc(100vh - 280px);"
    >
      <div 
        v-for="member in filteredMembers" 
        :key="member.id" 
        :class="[
          isDark 
            ? 'bg-[#1A1A1A] border-gray-800 hover:border-gray-700' 
            : 'bg-white border-transparent hover:border-gray-100'
        ]"
        class="p-5 rounded-[2rem] shadow-sm flex items-center justify-between border transition-all duration-500 group cursor-default"
      >
        <div class="flex items-center gap-4">
          <div 
            :class="[isDark ? 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'bg-blue-400']"
            class="w-2 h-2 rounded-full shrink-0 transition-all duration-500"
          ></div>
          
          <div class="min-w-0"> 
            <h3 
              :class="[isDark ? 'text-gray-100' : 'text-gray-800']"
              class="text-sm font-bold truncate transition-colors duration-500"
            >
              {{ member.nome }}
            </h3>
            <p 
              :class="[isDark ? 'text-gray-500' : 'text-gray-400']"
              class="text-[10px] uppercase tracking-widest truncate transition-colors duration-500"
            >
              {{ member.matricula }} • {{ member.email }}
            </p>
          </div>
        </div>

        <div 
          :class="[isDark ? 'text-gray-700 group-hover:text-gray-500' : 'text-gray-200 group-hover:text-gray-400']"
          class="hidden sm:block transition-colors duration-300"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M9 5l7 7-7 7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
      </div>

      <div v-if="filteredMembers.length === 0" class="py-12 text-center">
        <p :class="[isDark ? 'text-gray-600' : 'text-gray-300']" class="text-xs italic transition-colors">
          Nenhum membro encontrado...
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useMembers } from '../composables/useMembers'
import { useTheme } from '../composables/useTheme'

const { filteredMembers, searchQuery } = useMembers()
const { isDark } = useTheme()
</script>

<style scoped>
.custom-scroll::-webkit-scrollbar {
  width: 4px;
}
.custom-scroll::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scroll::-webkit-scrollbar-thumb {
  background: #8884;
  border-radius: 10px;
}
.custom-scroll::-webkit-scrollbar-thumb:hover {
  background: #8886;
}
</style>