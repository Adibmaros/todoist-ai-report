<script setup lang="ts">
import { BarChart3, Key, HelpCircle } from 'lucide-vue-next'

defineProps<{ 
  onOpenKey: () => void,
  onOpenGuide: () => void
}>()
</script>

<template>
  <div class="border-b border-slate-200 bg-white sticky top-0 z-30">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="bg-white p-1 rounded-lg border border-slate-100 shadow-sm">
          <img src="/logo.svg" alt="Logo" class="w-8 h-8 object-contain" />
        </div>
        <h1 class="font-bold text-lg tracking-tight text-slate-800">
          Todoist<span class="text-emerald-600">Insights</span>
        </h1>
      </div>
      <div class="flex items-center gap-4">
        <button
          @click="onOpenGuide()"
          class="text-xs font-semibold text-slate-500 hover:text-emerald-600 transition-colors flex items-center gap-1.5"
        >
          <HelpCircle class="w-3.5 h-3.5" />
          Cara Pakai
        </button>
        <button
          @click="onOpenKey()"
          class="text-xs font-semibold text-slate-500 hover:text-emerald-600 transition-colors flex items-center gap-1.5"
        >
          <Key class="w-3.5 h-3.5" />
          Groq API Key
        </button>
      </div>
    </div>
  </div>
</template>
