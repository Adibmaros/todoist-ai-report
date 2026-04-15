<script setup lang="ts">
import { Upload } from 'lucide-vue-next'

const emit = defineEmits<{
  (e: 'file', content: string, name: string): void
  (e: 'demo'): void
}>()

const handleFileUpload = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (e) => {
    emit('file', e.target?.result as string, file.name)
  }
  reader.readAsText(file)
}
</script>

<template>
  <section class="mb-12" v-motion-slide-visible-bottom>
    <div class="card bg-white border border-slate-200 shadow-sm rounded-2xl overflow-hidden hover:border-emerald-400 transition-all group">
      <div class="card-body items-center text-center py-20 sm:py-28">
        <div class="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 border border-slate-100 group-hover:bg-emerald-50 transition-colors">
          <Upload class="w-8 h-8 text-slate-400 group-hover:text-emerald-500" />
        </div>
        <h2 class="text-2xl font-bold mb-3 text-slate-900">Mulai Laporan Baru</h2>
        <p class="text-slate-500 mb-10 max-w-sm text-sm sm:text-base">
          Ekspor aktivitas Todoist dalam format <strong>.md</strong> dan unggah di sini.
        </p>
        <div class="flex flex-col items-center gap-4 w-full max-w-xs px-4">
          <input
            type="file"
            accept=".md"
            class="file-input file-input-bordered w-full bg-slate-50 border-slate-200 cursor-pointer text-sm"
            @change="handleFileUpload"
          />
          <button @click="emit('demo')" class="text-sm font-semibold text-slate-400 hover:text-emerald-600 transition-colors">
            Lihat Contoh (Demo)
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
