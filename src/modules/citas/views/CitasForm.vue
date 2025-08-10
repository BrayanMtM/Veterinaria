<template>
  <form
    @submit.prevent="handleSubmit"
    class="flex flex-col gap-6 p-8 items-center bg-gray-900 rounded-xl shadow-xl max-w-md mx-auto mt-8"
  >
    <h2 class="text-2xl font-bold text-white mb-4">Agregar Cita</h2>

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
      placeholder="Ej: Perro"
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

    <BaseButton buttonLabel="Agregar" />
  </form>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import BaseInput from '@/modules/components/BaseInput.vue'
import BaseButton from '@/modules/components/BaseButton.vue'
import { useCitasStore } from '@/stores/CitaStore'

const citasStore = useCitasStore()

const veterinarios = ['Dr. Brayan', 'Dr. Alan', 'Dr. Simon']

const formProps = {
  nombreDueno: '',
  tipoAnimal: '',
  veterinario: '',
  fecha: '',
  hora: '',
}

const formData = reactive({ ...formProps })
const errors = reactive({ ...formProps })

function validarFechaHora(fecha: string, hora: string) {
  const ahora = new Date()
  const fechaHoraIngresada = new Date(`${fecha}T${hora}`)
  return fechaHoraIngresada > ahora
}

function handleSubmit() {
  let valid = true
  Object.keys(formProps).forEach((key) => {
    if (!(formData as any)[key]?.trim()) {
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

  citasStore.agregarCita({ ...formData })

  Object.assign(formData, { ...formProps })
}
</script>
