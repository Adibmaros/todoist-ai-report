# Todoist Insights AI 📊

Aplikasi satu halaman (SPA) profesional untuk mengubah laporan aktivitas Todoist Anda (.md) menjadi analisis produktivitas strategis yang didukung oleh AI.

![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-blue.svg)
![Nuxt](https://img.shields.io/badge/Nuxt_4-00DC82?style=flat&logo=nuxt.js&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)

## ✨ Fitur Utama
- **Import Markdown**: Baca laporan ekspor dari Todoist secara langsung.
- **Analisis Strategis AI**: Menggunakan Groq AI (Llama 3) untuk memetakan pola, tren, dan pencapaian.
- **Ekspor PDF Profesional**: Hasilkan dokumen PDF berkualitas tinggi siap pakai untuk evaluasi pribadi atau profesional.
- **SaaS Aesthetic**: Antarmuka bersih, minimalis, dan berfokus pada data (No AI-look clutter).
- **Privasi Utama**: API Key dan data Anda disimpan secara lokal di browser.

## 🚀 Cara Menjalankan
1. Clone repositori ini.
2. Instal dependensi:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
4. Buka `http://localhost:3000` di browser Anda.

## 🔑 Konfigurasi AI
Anda memerlukan **Groq API Key**. Dapatkan secara gratis di [Groq Console](https://console.groq.com/). Masukkan key tersebut melalui antarmuka aplikasi.

## ⚖️ Lisensi (AGPL v3)
Proyek ini dilisensikan di bawah **GNU Affero General Public License v3.0**.

### Apa itu AGPL?
AGPL adalah lisensi *copyleft* yang kuat. Perbedaan utamanya dengan GPL standar adalah:
- **Ketentuan Jaringan**: Jika Anda memodifikasi kode ini dan menjalankannya sebagai layanan (SaaS), Anda **WAJIB** menyediakan kode sumber (source code) yang telah dimodifikasi tersebut kepada pengguna layanan Anda.
- Ini memastikan bahwa setiap inovasi yang dibangun di atas proyek open source ini tetap terbuka untuk komunitas, bahkan jika dijalankan di cloud.

---
*Dibuat untuk eksperimen laboratorium produktivitas.*
