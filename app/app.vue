<script setup lang="ts">
/**
 * Todoist Insights AI
 * Copyright (C) 2026 Adib Muhammad Maros
 * 
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as
 * published by the Free Software Foundation, either version 3 of the
 * License, or (at your option) any later version.
 * 
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU Affero General Public License for more details.
 * 
 * You should have received a copy of the GNU Affero General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */
import { ref, computed, onMounted } from 'vue'
import { Groq } from 'groq-sdk'
import { jsPDF } from 'jspdf'
import * as htmlToImage from 'html-to-image'
import { marked } from 'marked'
import { Sparkles, FileText } from 'lucide-vue-next'

// ─── State ────────────────────────────────────────────────────────────────────
const markdownContent = ref('')
const aiResponse = ref('')
const isLoading = ref(false)
const isExporting = ref(false)
const fileName = ref('')
const apiKey = ref('')
const showKeyInput = ref(false)
const showGuide = ref(false)
const errorMsg = ref('')

// ─── Init API key ─────────────────────────────────────────────────────────────
const runtimeConfig = useRuntimeConfig()
onMounted(() => {
  // Prioritas: .env (runtimeConfig) > localStorage
  const envKey = runtimeConfig.public.groqApiKey as string
  const localKey = localStorage.getItem('groq_api_key')
  
  if (envKey && envKey.length > 10) {
    apiKey.value = envKey
  } else if (localKey && localKey.length > 10) {
    apiKey.value = localKey
  } else {
    showKeyInput.value = true
  }
})

const saveApiKey = () => {
  localStorage.setItem('groq_api_key', apiKey.value)
  showKeyInput.value = false
  errorMsg.value = ''
}

// ─── File handling ─────────────────────────────────────────────────────────────
const onFile = (content: string, name: string) => {
  markdownContent.value = content
  fileName.value = name
  aiResponse.value = ''
  errorMsg.value = ''
}

const onDemo = async () => {
  try {
    const res = await fetch('/report-2026-04-15.md')
    if (res.ok) {
      markdownContent.value = await res.text()
      fileName.value = 'Demo — report-2026-04-15.md'
      aiResponse.value = ''
    }
  } catch { /* silent */ }
}

const clearFile = () => {
  markdownContent.value = ''
  fileName.value = ''
  aiResponse.value = ''
  errorMsg.value = ''
}

// ─── AI Analysis ───────────────────────────────────────────────────────────────
const processWithAI = async () => {
  if (!apiKey.value) { showKeyInput.value = true; return }
  if (!markdownContent.value) return

  isLoading.value = true
  errorMsg.value = ''

  try {
    const groq = new Groq({ apiKey: apiKey.value, dangerouslyAllowBrowser: true })

    const prompt = `
Kamu adalah analis data produktivitas. Tugasmu adalah menganalisis laporan aktivitas Todoist berikut secara faktual dan ringkas.

Data:
---
${markdownContent.value}
---

**ATURAN KETAT:**
- FOKUS pada DATA. Sebutkan angka, waktu, hari, dan nama tugas yang KONKRET dari data di atas.
- Gunakan Bahasa Indonesia.
- Format: Markdown bersih, tanpa basa-basi panjang.
- Nasehat/rekomendasi MAKSIMAL 3 poin singkat di bagian akhir saja.

**Output harus persis mengikuti struktur ini:**

## 📊 Ringkasan Data
- Total tugas selesai: [hitung dari data]
- Rentang tanggal: [dari data]
- Rata-rata tugas per hari: [hitung]
- Hari paling produktif: [dari data, sebutkan hari & jumlah tugasnya]
- Jam tersibuk: [dari data, sebutkan jam berapa banyak tugas diselesaikan]

## ✅ Tugas yang Diselesaikan
[Kelompokkan tugas per hari. Format: **[Tanggal & Hari]** → list tugas beserta jamnya. Urutkan dari terbaru.]

## 📈 Pola Kerja
[Narasi 2-3 paragraf pendek berdasarkan DATA. Sebutkan pola konkret: apakah pengguna lebih aktif pagi/sore/malam? Apakah ada hari kosong? Jenis pekerjaan apa yang dominan?]

## 💡 3 Catatan Singkat
[Maksimal 3 poin singkat & spesifik dari data. Bukan ceramah umum.]
`

    const completion = await groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'llama-3.3-70b-versatile',
    })
    aiResponse.value = completion.choices[0]?.message?.content || 'Gagal mendapatkan respons AI.'
  } catch (err: any) {
    errorMsg.value = 'Terjadi kesalahan: ' + (err.message || 'Gagal memproses AI.')
  } finally {
    isLoading.value = false
  }
}

// ─── PDF Export (multi-page) ───────────────────────────────────────────────────
const exportToPDF = async () => {
  const element = document.getElementById('report-content')
  if (!element) { errorMsg.value = 'Elemen laporan tidak ditemukan.'; return }

  isExporting.value = true
  errorMsg.value = ''
  try {
    window.scrollTo(0, 0)
    await new Promise(r => setTimeout(r, 300))

    const dataUrl = await htmlToImage.toPng(element, {
      quality: 0.95,
      pixelRatio: 2,
      backgroundColor: '#ffffff',
      style: { borderRadius: '0' }
    })

    const pdf = new jsPDF('p', 'mm', 'a4')
    const pw = pdf.internal.pageSize.getWidth()
    const ph = pdf.internal.pageSize.getHeight()
    const imgProps = pdf.getImageProperties(dataUrl)
    const imgH = (imgProps.height * pw) / imgProps.width
    let left = imgH
    let pos = 0

    pdf.addImage(dataUrl, 'PNG', 0, pos, pw, imgH)
    left -= ph
    while (left >= 0) {
      pos = left - imgH
      pdf.addPage()
      pdf.addImage(dataUrl, 'PNG', 0, pos, pw, imgH)
      left -= ph
    }

    pdf.save(`Todoist-Report-${new Date().toISOString().split('T')[0]}.pdf`)
  } catch (err: any) {
    errorMsg.value = 'Gagal mengekspor PDF: ' + (err.message || 'Coba lagi')
  } finally {
    isExporting.value = false
  }
}

// ─── Computed ──────────────────────────────────────────────────────────────────
const renderedMarkdown = computed(() => marked.parse(markdownContent.value) as string)
const renderedAIResponse = computed(() => marked.parse(aiResponse.value) as string)
const generatedAt = computed(() =>
  new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
)
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-100">

    <!-- Navbar -->
    <AppHeader 
      :on-open-key="() => showKeyInput = true" 
      :on-open-guide="() => showGuide = true"
    />

    <!-- Guide Modal -->
    <GuideModal
      v-if="showGuide"
      @close="showGuide = false"
    />

    <!-- API Key Modal -->
    <ApiKeyModal
      v-if="showKeyInput"
      :model-value="apiKey"
      @update:model-value="apiKey = $event"
      @save="saveApiKey"
      @close="showKeyInput = false"
    />

    <div class="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12">

      <!-- ── Hero (before any file) ───────────────────────────── -->
      <section v-if="!markdownContent && !aiResponse" class="text-center mb-12 md:mb-16" v-motion-fade>
        <div class="flex justify-center mb-10">
          <div class="w-24 h-24 p-3 bg-white rounded-3xl shadow-xl shadow-emerald-100 border border-emerald-50 relative overflow-hidden group">
            <div class="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <img src="/logo.svg" alt="Todoist Insights" class="w-full h-full object-contain relative z-10" />
          </div>
        </div>
        <h2 class="text-3xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight leading-tight">
          Optimalkan Sistem Kerja Anda.
        </h2>
        <p class="text-slate-500 text-base md:text-lg max-w-lg mx-auto">
          Upload laporan Todoist (.md) dan dapatkan analisis aktivitas berbasis AI secara instan.
        </p>
      </section>

      <!-- ── Step 1: Upload ────────────────────────────────────── -->
      <FileUploader
        v-if="!markdownContent"
        @file="onFile"
        @demo="onDemo"
      />

      <!-- ── Step 2: Workspace ─────────────────────────────────── -->
      <div v-else class="mb-12">

        <!-- Layout: sidebar + content -->
        <div class="flex flex-col lg:flex-row gap-8 items-start">

          <!-- Sticky Sidebar (fixed width) -->
          <div class="w-full lg:w-72 xl:w-80 shrink-0">
            <AnalysisSidebar
              :file-name="fileName"
              :is-loading="isLoading"
              :is-exporting="isExporting"
              :has-report="!!aiResponse"
              :error="errorMsg"
              @clear="clearFile"
              @generate="processWithAI"
              @export="exportToPDF"
            />
          </div>

          <!-- Main content: grows to fill remaining space -->
          <div class="min-w-0 flex-1 space-y-8" v-motion-slide-right>

            <!-- Raw Preview -->
            <div v-if="!aiResponse && !isLoading" class="card bg-white border border-slate-200 shadow-sm rounded-2xl">
              <div class="card-body p-8">
                <div class="flex items-center gap-3 mb-8 border-b border-slate-100 pb-5">
                  <FileText class="w-5 h-5 text-slate-400" />
                  <h2 class="font-black text-slate-800 text-xl tracking-tight">Preview Data</h2>
                </div>
                <div
                  class="prose prose-slate max-w-none prose-p:text-slate-500 prose-headings:text-slate-900 prose-li:text-slate-500 break-words"
                  v-html="renderedMarkdown"
                />
              </div>
            </div>

            <!-- Loading -->
            <div v-if="isLoading" class="card bg-white border border-slate-200 shadow-sm py-28 text-center items-center rounded-2xl">
              <div class="relative w-16 h-16 mb-8">
                <div class="absolute inset-0 border-2 border-slate-100 rounded-full"></div>
                <div class="absolute inset-0 border-2 border-t-emerald-600 rounded-full animate-spin"></div>
                <Sparkles class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 text-emerald-600 animate-pulse" />
              </div>
              <h3 class="text-xl font-black text-slate-900 mb-1">Memproses Data...</h3>
              <p class="text-slate-400 text-sm">AI sedang menganalisis pola aktivitas Anda.</p>
            </div>

            <!-- AI Report — A4 document block -->
            <div v-if="aiResponse && !isLoading" class="overflow-x-auto">
              <div class="shadow-lg rounded-xl overflow-hidden border border-slate-200" style="width:794px;">
                <ReportDocument
                  :file-name="fileName"
                  :html-content="renderedAIResponse"
                  :generated-at="generatedAt"
                />
              </div>
            </div>

          </div>
        </div>
      </div>

      <!-- Footer -->
      <footer class="mt-20 border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-[10px] font-bold uppercase tracking-widest pb-12">
        <p>&copy; 2026 Adib Muhammad Maros. Todoist Insights AI.</p>
        <div class="flex gap-8">
          <a href="https://console.groq.com" target="_blank" class="hover:text-emerald-600 transition-colors">Groq Console</a>
          <a href="https://www.gnu.org/licenses/agpl-3.0.html" target="_blank" class="hover:text-emerald-600 transition-colors">AGPL v3</a>
        </div>
      </footer>
    </div>
  </div>
</template>
