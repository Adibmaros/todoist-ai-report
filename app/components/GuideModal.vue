<script setup lang="ts">
import { 
  X, 
  Settings, 
  ExternalLink, 
  StepForward, 
  FileJson, 
  FileText, 
  Cpu, 
  Download,
  CheckCircle2
} from 'lucide-vue-next'

const emit = defineEmits<{
  (e: 'close'): void
}>()

const steps = [
  {
    title: 'Siapkan Todoist',
    desc: 'Pastikan Anda memiliki aktivitas yang sudah diselesaikan di akun Todoist Anda.',
    icon: CheckCircle2,
    color: 'text-blue-500'
  },
  {
    title: 'Ekspor Aktivitas (.md)',
    desc: 'Buka Todoist → Pengaturan → Produktivitas → Ekspor Aktivitas. Simpan sebagai file .md.',
    icon: ExternalLink,
    color: 'text-emerald-500'
  },
  {
    title: 'Unggah ke Aplikasi',
    desc: 'Kembali ke sini, klik area "Mulai Laporan Baru" dan pilih file .md yang Anda unduh tadi.',
    icon: FileText,
    color: 'text-purple-500'
  },
  {
    title: 'Generate Insights',
    desc: 'Klik tombol "Generate Insights". AI akan menganalisis pola kerja Anda secara mendalam.',
    icon: Cpu,
    color: 'text-amber-500'
  },
  {
    title: 'Ekspor Hasil PDF',
    desc: 'Setelah laporan muncul, klik "Export as PDF" untuk mengunduh audit profesional Anda.',
    icon: Download,
    color: 'text-rose-500'
  }
]
</script>

<template>
  <dialog class="modal modal-open bg-slate-900/60 backdrop-blur-md z-[100]">
    <div class="modal-box bg-white border border-slate-200 shadow-2xl rounded-3xl max-w-2xl p-0 overflow-hidden">
      <!-- Header -->
      <div class="bg-slate-50 border-b border-slate-100 p-6 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-100">
            <Settings class="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 class="font-black text-slate-800 text-lg tracking-tight">Panduan Penggunaan</h3>
            <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Langkah Demi Langkah</p>
          </div>
        </div>
        <button @click="emit('close')" class="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-400">
          <X class="w-5 h-5" />
        </button>
      </div>

      <!-- Content -->
      <div class="p-8 space-y-8 max-h-[70vh] overflow-y-auto">
        <div v-for="(step, index) in steps" :key="index" class="flex gap-6 group">
          <div class="flex flex-col items-center">
            <div :class="['w-12 h-12 rounded-2xl flex items-center justify-center border-2 border-slate-50 shadow-sm transition-all group-hover:scale-110 bg-white z-10', step.color]">
              <component :is="step.icon" class="w-6 h-6" />
            </div>
            <div v-if="index !== steps.length - 1" class="w-0.5 h-full bg-slate-100 -mt-2 mb-2"></div>
          </div>
          <div class="pb-8">
            <h4 class="font-black text-slate-800 mb-1 flex items-center gap-2">
              <span class="text-[10px] bg-slate-100 text-slate-500 w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {{ index + 1 }}
              </span>
              {{ step.title }}
            </h4>
            <p class="text-sm text-slate-500 leading-relaxed max-w-md">
              {{ step.desc }}
              <a v-if="index === 0" href="https://todoist.com" target="_blank" class="inline-flex items-center gap-1 text-emerald-600 font-bold hover:underline ml-1">
                Buka Todoist <ExternalLink class="w-3 h-3" />
              </a>
            </p>
            <div v-if="index === 1" class="mt-3">
              <span class="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-1 rounded font-bold uppercase">Tips:</span>
              <span class="text-[10px] text-slate-400 ml-2 italic">Pastikan memilih format Markdown (.md) saat ekspor di Todoist.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer Action -->
      <div class="p-6 bg-slate-50 border-t border-slate-100 text-center">
        <button @click="emit('close')" class="btn bg-slate-900 border-0 hover:bg-slate-800 text-white px-10 rounded-xl h-12">
          Saya Mengerti, Ayo Mulai!
        </button>
      </div>
    </div>
    <div class="modal-backdrop" @click="emit('close')"></div>
  </dialog>
</template>

<style scoped>
/* Hidden scrollbar but keep functionality */
.max-h-\[70vh\]::-webkit-scrollbar {
  width: 4px;
}
.max-h-\[70vh\]::-webkit-scrollbar-track {
  background: transparent;
}
.max-h-\[70vh\]::-webkit-scrollbar-thumb {
  background: #f1f5f9;
  border-radius: 10px;
}
</style>
