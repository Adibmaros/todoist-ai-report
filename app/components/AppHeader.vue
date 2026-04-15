<script setup lang="ts">
import { BarChart3, Key } from 'lucide-vue-next'

defineProps<{ onOpenKey: () => void }>()
</script>

<template>
  <div class="border-b border-slate-200 bg-white sticky top-0 z-30">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="bg-emerald-600 p-2 rounded-lg">
          <BarChart3 class="w-5 h-5 text-white" />
        </div>
        <h1 class="font-bold text-lg tracking-tight text-slate-800">
          Todoist<span class="text-emerald-600">Insights</span>
        </h1>
      </div>
      <button
        @click="onOpenKey()"
        class="text-xs font-semibold text-slate-500 hover:text-emerald-600 transition-colors flex items-center gap-1.5"
      >
        <Key class="w-3.5 h-3.5" />
        Groq API Key
      </button>
    </div>
  </div>
</template>
