<template>
  <div class="min-h-screen flex items-center justify-center bg-cyan-400">
    <!-- Caja del formulario -->
    <form
      @submit.prevent="login"
      class="flex flex-col gap-6 p-8 items-center bg-gray-600 rounded-xl shadow-xl max-w-md w-full"
    >
      <h2 class="text-2xl font-bold text-white mb-4">Iniciar Sesión</h2>

      <BaseInput
        inputLabel="Usuario"
        inputType="text"
        inputName="usuario"
        v-model="username"
        placeholder="Escribe tu usuario"
        :inputError="errorUsuario"
      />

      <BaseInput
        inputLabel="Contraseña"
        inputType="password"
        inputName="password"
        v-model="password"
        placeholder="Escribe tu contraseña"
        :inputError="errorPassword"
      />

      <BaseButton :buttonLabel="'Ingresar'" />

      <p v-if="errorGeneral" class="text-red-500 text-sm mt-2">{{ errorGeneral }}</p>
    </form>
  </div>
</template>

<script setup lang="ts">
import BaseInput from '@/modules/components/BaseInput.vue'
import BaseButton from '@/modules/components/BaseButton.vue'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const username = ref('')
const password = ref('')
const errorUsuario = ref('')
const errorPassword = ref('')
const errorGeneral = ref('')
const router = useRouter()

const USER = 'brayan'
const PASS = '1234'

function login() {
  errorUsuario.value = ''
  errorPassword.value = ''
  errorGeneral.value = ''

  if (!username.value.trim()) {
    errorUsuario.value = 'El usuario es requerido.'
    return
  }
  if (!password.value.trim()) {
    errorPassword.value = 'La contraseña es requerida.'
    return
  }

  if (username.value === USER && password.value === PASS) {
    router.push('/home')
  } else {
    errorGeneral.value = 'Usuario o contraseña incorrectos.'
  }
}
</script>
