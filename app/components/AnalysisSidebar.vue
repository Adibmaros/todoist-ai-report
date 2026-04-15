<script setup lang="ts">
import { FileText, Cpu, Download, X, AlertCircle } from 'lucide-vue-next'

defineProps<{
  fileName: string
  isLoading: boolean
  isExporting: boolean
  hasReport: boolean
  error: string
}>()

const emit = defineEmits<{
  (e: 'clear'): void
  (e: 'generate'): void
  (e: 'export'): void
}>()
</script>

<template>
  <aside class="lg:col-span-4" v-motion-slide-left>
    <div class="card bg-white border border-slate-200 shadow-sm rounded-2xl sticky top-24">
      <div class="card-body p-6">
        <!-- Status Bar -->
        <div class="flex items-center justify-between mb-6">
          <div class="flex items-center gap-2">
            <div class="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span class="text-xs font-bold uppercase tracking-wider text-slate-400">File Active</span>
          </div>
          <button @click="emit('clear')" class="text-slate-400 hover:text-red-500 transition-colors" title="Hapus file">
            <X class="w-4 h-4" />
          </button>
        </div>

        <!-- File Info -->
        <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 mb-8 overflow-hidden">
          <p class="text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest">Source File</p>
          <div class="flex items-center gap-2">
            <FileText class="w-4 h-4 text-slate-400 shrink-0" />
            <h3 class="font-bold text-slate-800 truncate text-sm" :title="fileName">
              {{ fileName }}
            </h3>
          </div>
        </div>

        <!-- Actions -->
        <div class="space-y-3">
          <button
            @click="emit('generate')"
            class="btn bg-slate-900 border-0 hover:bg-slate-800 text-white w-full rounded-xl flex items-center justify-center gap-2 h-12"
            :disabled="isLoading"
          >
            <Cpu v-if="!isLoading" class="w-4 h-4" />
            <span v-else class="loading loading-spinner loading-sm"></span>
            {{ isLoading ? 'Memproses...' : 'Generate Insights' }}
          </button>

          <button
            v-if="hasReport"
            @click="emit('export')"
            class="btn btn-outline border-slate-200 hover:bg-emerald-50 hover:border-emerald-400 text-slate-700 w-full rounded-xl flex items-center justify-center gap-2 h-12 transition-all"
            :disabled="isExporting"
          >
            <Download v-if="!isExporting" class="w-4 h-4 text-emerald-600" />
            <span v-else class="loading loading-spinner loading-sm"></span>
            {{ isExporting ? 'Mengekspor...' : 'Export as PDF' }}
          </button>
        </div>

        <!-- Error -->
        <div v-if="error" class="mt-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-2 text-xs text-red-600">
          <AlertCircle class="w-4 h-4 shrink-0 mt-0.5" />
          <span>{{ error }}</span>
        </div>
      </div>
    </div>
  </aside>
</template>
