<script setup lang="ts">
import { Key } from 'lucide-vue-next'

const props = defineProps<{ modelValue: string }>()
const emit = defineEmits<{
  (e: 'update:modelValue', val: string): void
  (e: 'save'): void
  (e: 'close'): void
}>()
</script>

<template>
  <dialog class="modal modal-open bg-slate-900/40 backdrop-blur-sm">
    <div class="modal-box bg-white border border-slate-200 shadow-xl rounded-2xl max-w-md">
      <h3 class="font-bold text-lg mb-1 flex items-center gap-2 text-slate-900">
        <Key class="w-5 h-5 text-emerald-600" />
        Groq API Key
      </h3>
      <p class="text-sm text-slate-500 mb-6 leading-relaxed">
        API Key disimpan hanya di browser Anda. Dapatkan key gratis di
        <a href="https://console.groq.com" target="_blank" class="text-emerald-600 font-semibold hover:underline">console.groq.com</a>.
      </p>
      <div class="form-control">
        <input
          :value="modelValue"
          @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
          type="password"
          placeholder="gsk_..."
          class="input input-bordered focus:border-emerald-600 bg-slate-50 border-slate-200 w-full"
          @keyup.enter="emit('save')"
        />
      </div>
      <div class="modal-action">
        <button @click="emit('save')" class="btn bg-slate-900 hover:bg-slate-800 border-0 text-white px-8 rounded-lg">
          Simpan
        </button>
      </div>
    </div>
    <div class="modal-backdrop" @click="emit('close')"></div>
  </dialog>
</template>
