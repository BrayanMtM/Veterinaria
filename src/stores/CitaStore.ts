import { defineStore } from 'pinia'

interface Cita {
  nombreDueño: string
  tipoAnimal: string
  veterinario: string
  fecha: string
  hora: string
}

export const useCitasStore = defineStore('citasStore', {
  state: () => ({
    citas: [] as Cita[],
  }),
  actions: {
    agregarCita(cita: Cita) {
      this.citas.push(cita)
    },
    editarCita(index: number, cita: Cita) {
      this.citas[index] = cita
    },
    eliminarCita(index: number) {
      this.citas.splice(index, 1)
    },
  },
})
