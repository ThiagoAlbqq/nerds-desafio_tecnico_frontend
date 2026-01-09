<template>
  <section 
    :class="[isDark ? 'bg-[#1A1A1A] border-gray-800' : 'bg-white border-transparent']"
    class="rounded-[2.5rem] p-8 shadow-sm border transition-all duration-500"
  >
    <form @submit.prevent="handleSubmit" class="space-y-6">
      
      <div 
        :class="[isDark ? 'bg-[#2A2A2A]' : 'bg-gray-100']"
        class="flex p-1 rounded-full w-full transition-colors duration-500"
      >
        <button @click="setTheme(false)" type="button" 
          :class="[!isDark ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-300']"
          class="flex-1 rounded-full py-2 text-xs font-bold transition-all duration-300">
          Light
        </button>
        <button @click="setTheme(true)" type="button" 
          :class="[isDark ? 'bg-[#444] shadow-sm text-white' : 'text-gray-400 hover:text-gray-600']"
          class="flex-1 rounded-full py-2 text-xs font-bold transition-all duration-300">
          Dark
        </button>
      </div>

      <div class="space-y-2">
        <label :class="[isDark ? 'text-gray-500' : 'text-gray-400']" class="block text-[11px] font-bold uppercase tracking-[0.15em] ml-1">
          Nome
        </label>
        <input v-model="form.nome" type="text" placeholder="Nome do membro..." 
          :class="[isDark ? 'bg-[#252525] text-gray-200 placeholder-gray-600' : 'bg-[#F9F9F9] text-gray-900 placeholder-gray-400', errors.nome ? 'ring-1 ring-red-400' : '']"
          class="w-full border-none rounded-2xl p-4 text-sm focus:ring-1 focus:ring-gray-400 outline-none transition-all duration-500" />
        <p v-if="errors.nome" class="text-[10px] text-red-400 font-bold uppercase tracking-tighter ml-2">{{ errors.nome }}</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
        <div class="space-y-2">
          <label :class="[isDark ? 'text-gray-500' : 'text-gray-400']" class="block text-[10px] font-bold uppercase tracking-widest ml-1">Matrícula</label>
          <input v-model="form.matricula" type="text" placeholder="Apenas números" 
            :class="[isDark ? 'bg-[#252525] text-gray-200 placeholder-gray-600' : 'bg-[#F9F9F9] text-gray-900 placeholder-gray-400', errors.matricula ? 'ring-1 ring-red-400' : '']"
            class="w-full border-none rounded-2xl p-4 text-sm focus:ring-1 focus:ring-gray-400 outline-none transition-all duration-500" />
          <p v-if="errors.matricula" class="text-[10px] text-red-400 font-bold uppercase tracking-tighter ml-2">{{ errors.matricula }}</p>
        </div>

        <div class="space-y-2">
          <label :class="[isDark ? 'text-gray-500' : 'text-gray-400']" class="block text-[10px] font-bold uppercase tracking-widest ml-1">E-mail</label>
          <input v-model="form.email" type="email" placeholder="email@ufc.br" 
            :class="[isDark ? 'bg-[#252525] text-gray-200 placeholder-gray-600' : 'bg-[#F9F9F9] text-gray-900 placeholder-gray-400', errors.email ? 'ring-1 ring-red-400' : '']"
            class="w-full border-none rounded-2xl p-4 text-sm focus:ring-1 focus:ring-gray-400 outline-none transition-all duration-500" />
          <p v-if="errors.email" class="text-[10px] text-red-400 font-bold uppercase tracking-tighter ml-2">{{ errors.email }}</p>
        </div>
      </div>

      <div class="flex gap-3 pt-4">
        <button @click="resetForm" type="button" 
          :class="[isDark ? 'bg-[#252525] text-gray-500 hover:bg-[#333]' : 'bg-[#F9F9F9] text-gray-500 hover:bg-gray-100']"
          class="flex-1 font-bold py-4 rounded-3xl text-sm transition-all duration-300">
          Clear
        </button>
        <button type="submit" 
          :class="[isDark ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-900/20' : 'bg-[#222222] hover:bg-black shadow-gray-400/20']"
          class="flex-1 text-white font-bold py-4 rounded-3xl text-sm transition-all duration-300 shadow-lg transform active:scale-95">
          Add
        </button>
      </div>
    </form>
  </section>
</template>

<script setup>
import { reactive } from 'vue'
import { useMembers } from '../composables/useMembers'
import { useTheme } from '../composables/useTheme'

const { addMember } = useMembers()
const { isDark, setTheme } = useTheme()

const form = reactive({ nome: '', matricula: '', email: '' })
const errors = reactive({ nome: '', matricula: '', email: '' })

const validate = () => {
  let isValid = true
  errors.nome = ''
  errors.matricula = ''
  errors.email = ''

  if (!form.nome.trim()) {
    errors.nome = "Nome é obrigatório"
    isValid = false
  }

  if (!form.matricula.trim()) {
    errors.matricula = "Matrícula é obrigatória"
    isValid = false
  } else if (isNaN(form.matricula)) {
    errors.matricula = "Use apenas números"
    isValid = false
  } else if (form.matricula.length > 6) {
    errors.matricula = "Máximo 6 dígitos"
    isValid = false
  }

  if (!form.email.trim()) {
    errors.email = "E-mail é obrigatório"
    isValid = false
  } else if (!form.email.includes('@')) {
    errors.email = "E-mail inválido"
    isValid = false
  }

  return isValid
}

const handleSubmit = () => {
  if (validate()) {
    addMember({ ...form })
    resetForm()
  }
}

const resetForm = () => {
  form.nome = ''
  form.matricula = ''
  form.email = ''
  errors.nome = ''
  errors.matricula = ''
  errors.email = ''
}
</script>