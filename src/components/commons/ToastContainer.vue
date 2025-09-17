<template>
  <div class="fixed top-5 right-5 space-y-3 z-50">
    <Toast v-for="toast in toasts" :key="toast.id" :message="toast.message" :type="toast.type" />
  </div>
</template>

<script setup>
import { toasts } from "@/composables/useToast"
import Toast from "./Toast.vue"
</script>