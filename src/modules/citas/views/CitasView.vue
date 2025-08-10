<template>
  <div class="p-6 max-w-xl mx-auto">
    <h1 class="text-xl font-semibold text-white mb-3 text-center">Citas Programadas</h1>

    <ul class="space-y-2 flex flex-col items-center mb-6">
      <li
        v-for="(cita, index) in citas"
        :key="index"
        class="bg-gray-800 rounded-lg shadow-md px-4 py-3 flex flex-col items-center justify-center hover:bg-gray-700 transition w-full max-w-md"
      >
        <div class="w-full text-center mb-2">
          <span class="text-white font-bold">{{ cita.nombreDueno }}</span>
          <span class="ml-2 text-gray-400">| {{ cita.tipoAnimal }}</span>
          <span class="ml-2 text-cyan-400">({{ cita.veterinario }})</span>
          <div class="text-gray-300">{{ cita.fecha }} {{ cita.hora }}</div>
        </div>
        <div class="flex gap-3">
          <button
            class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
            @click="editCita(index)"
          >
            Editar
          </button>
          <button
            class="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
            @click="deleteCita(index)"
          >
            Eliminar
          </button>
        </div>
      </li>
    </ul>

    <form
      v-if="editIndex !== null"
      @submit.prevent="handleUpdate"
      class="flex flex-col gap-6 p-8 items-center bg-gray-900 rounded-xl shadow-xl max-w-md mx-auto"
    >
      <h2 class="text-2xl font-bold text-white mb-4">Editar Cita</h2>

      <BaseInput
        inputLabel="Nombre del Dueño"
        inputType="text"
        inputName="nombreDueno"
        v-model="formData.nombreDueno"
        placeholder="Escribe el nombre del dueño"
        :inputError="errors.nombreDueno"
      />

      <BaseInput
        inputLabel="Tipo de Animal"
        inputType="text"
        inputName="tipoAnimal"
        v-model="formData.tipoAnimal"
        placeholder="Ej: Perro, Gato..."
        :inputError="errors.tipoAnimal"
      />

      <BaseInput
        inputLabel="Veterinario"
        inputName="veterinario"
        :options="veterinarios"
        v-model="formData.veterinario"
        :inputError="errors.veterinario"
      />

      <BaseInput
        inputLabel="Fecha"
        inputType="date"
        inputName="fecha"
        v-model="formData.fecha"
        :inputError="errors.fecha"
      />

      <BaseInput
        inputLabel="Hora"
        inputType="time"
        inputName="hora"
        v-model="formData.hora"
        :inputError="errors.hora"
      />

      <BaseButton buttonLabel="Actualizar Cita" />
      <button
        type="button"
        @click="cancelEdit"
        class="mt-2 bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded"
      >
        Cancelar
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import BaseInput from '@/modules/components/BaseInput.vue'
import BaseButton from '@/modules/components/BaseButton.vue'
import { useCitasStore } from '@/stores/CitaStore'

const citasStore = useCitasStore()
const citas = citasStore.citas

const veterinarios = ['Dr. López', 'Dra. Martínez', 'Dr. García']

const formProps = {
  nombreDueno: '',
  tipoAnimal: '',
  veterinario: '',
  fecha: '',
  hora: '',
}

const formData = reactive({ ...formProps })
const errors = reactive({ ...formProps })

const editIndex = ref<number | null>(null)

function editCita(index: number) {
  const cita = citas[index]
  formData.nombreDueno = cita.nombreDueno
  formData.tipoAnimal = cita.tipoAnimal
  formData.veterinario = cita.veterinario
  formData.fecha = cita.fecha
  formData.hora = cita.hora
  editIndex.value = index
}

function deleteCita(index: number) {
  citasStore.eliminarCita(index)
  if (editIndex.value === index) {
    cancelEdit()
  }
}

function validarFechaHora(fecha: string, hora: string) {
  const ahora = new Date()
  const fechaHoraIngresada = new Date(`${fecha}T${hora}`)
  return fechaHoraIngresada > ahora
}

function handleUpdate() {
  let valid = true
  Object.keys(formProps).forEach((key) => {
    if (!(formData as any)[key].trim()) {
      (errors as any)[key] = `El campo ${key} es requerido.`
      valid = false
    } else {
      (errors as any)[key] = ''
    }
  })

  if (!validarFechaHora(formData.fecha, formData.hora)) {
    errors.fecha = 'La fecha y hora deben ser futuras.'
    valid = false
  }

  if (!valid) return

  if (editIndex.value !== null) {
    citasStore.editarCita(editIndex.value, { ...formData })
    cancelEdit()
  }
}

function cancelEdit() {
  Object.assign(formData, { ...formProps })
  editIndex.value = null
}
</script>
