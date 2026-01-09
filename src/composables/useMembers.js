import { ref, computed } from 'vue'

const members = ref([
  { id: 1, nome: 'Thiago Albuquerque', matricula: '554433', email: 'thiago@ufc.br' },
  { id: 2, nome: 'Alan Turing', matricula: '123456', email: 'turing@ufc.br' },
  { id: 3, nome: 'Grace Hopper', matricula: '987654', email: 'hopper@ufc.br' }
])

const searchQuery = ref('')

export function useMembers() {

  const addMember = (member) => {
    const newMember = {
      id: Date.now(),
      ...member
    }
    members.value.push(newMember)
  }

  const filteredMembers = computed(() => {
    const query = searchQuery.value.toLowerCase()
    return members.value.filter(m =>
      m.nome.toLowerCase().includes(query) ||
      m.matricula.includes(query)
    )
  })

  return {
    members,
    addMember,
    filteredMembers,
    searchQuery
  }
}