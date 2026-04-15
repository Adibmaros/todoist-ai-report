<script setup lang="ts">
/**
 * Todoist Insights AI - Report Document Component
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
 */
defineProps<{
  fileName: string
  htmlContent: string
  generatedAt: string
}>()
</script>

<template>
  <!--
    A4 = 210mm wide. At 96dpi → 794px. We use 794px as the canonical width.
    pixelRatio:2 in html-to-image makes final canvas 1588px wide which jsPDF
    scales back down to 210mm perfectly.
    All colours are HEX-only to avoid oklch() parse errors in html-to-image.
  -->
  <div
    id="report-content"
    style="
      width: 794px;
      min-width: 794px;
      background: #ffffff;
      color: #1e293b;
      font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
      font-size: 13px;
      line-height: 1.7;
      word-break: break-word;
      overflow-wrap: break-word;
    "
  >

    <!-- ═══════════════════════════════════════════════════════════
         HEADER — full-bleed emerald band
    ════════════════════════════════════════════════════════════ -->
    <div style="background:#059669; padding: 36px 56px 30px;">

      <!-- Top row: branding + meta -->
      <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:24px;">

        <!-- Left: icon + title -->
        <div style="display:flex; align-items:center; gap:16px;">
          <div style="
            width: 44px; height: 44px;
            background: rgba(255,255,255,0.18);
            border-radius: 10px;
            display:flex; align-items:center; justify-content:center;
            flex-shrink:0;
          ">
            <!-- Bar chart SVG (inline, no Vue component dependency for pdf capture) -->
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="20" x2="18" y2="10"/>
              <line x1="12" y1="20" x2="12" y2="4"/>
              <line x1="6"  y1="20" x2="6"  y2="14"/>
              <line x1="2"  y1="20" x2="22" y2="20"/>
            </svg>
          </div>
          <div>
            <p style="color:rgba(255,255,255,0.55); font-size:9px; font-weight:800; letter-spacing:0.18em; text-transform:uppercase; margin:0 0 5px;">
              Laporan Aktivitas
            </p>
            <p style="color:#ffffff; font-size:24px; font-weight:900; letter-spacing:-0.04em; margin:0; line-height:1.05;">
              Activity&nbsp;Insights
            </p>
          </div>
        </div>

        <!-- Right: meta info -->
        <div style="text-align:right; flex-shrink:0; max-width:220px;">
          <p style="color:rgba(255,255,255,0.5); font-size:9px; font-weight:700; letter-spacing:0.12em; text-transform:uppercase; margin:0 0 4px;">Sumber File</p>
          <p style="color:#ffffff; font-size:11px; font-weight:700; margin:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:220px;">
            {{ fileName }}
          </p>
          <p style="color:rgba(255,255,255,0.45); font-size:9px; margin:8px 0 0; font-weight:600;">
            {{ generatedAt }}
          </p>
        </div>
      </div>

      <!-- Divider + generator tag -->
      <div style="margin-top:22px; padding-top:16px; border-top:1px solid rgba(255,255,255,0.18); display:flex; align-items:center; gap:8px;">
        <div style="width:5px; height:5px; border-radius:50%; background:rgba(255,255,255,0.45);"></div>
        <p style="color:rgba(255,255,255,0.45); font-size:9px; font-weight:700; letter-spacing:0.14em; text-transform:uppercase; margin:0;">
          Dihasilkan oleh Groq Llama-3 · Todoist Insights AI
        </p>
      </div>
    </div>

    <!-- ═══════════════════════════════════════════════════════════
         BODY — document-style padding = 56px sides, 48px top/bot
    ════════════════════════════════════════════════════════════ -->
    <div style="padding: 52px 56px 56px;">
      <div class="report-prose" v-html="htmlContent" />
    </div>

    <!-- ═══════════════════════════════════════════════════════════
         FOOTER
    ════════════════════════════════════════════════════════════ -->
    <div style="
      background: #f8fafc;
      border-top: 1px solid #e2e8f0;
      padding: 13px 56px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    ">
      <span style="font-size:8.5px; font-weight:700; color:#94a3b8; text-transform:uppercase; letter-spacing:0.14em;">
        Adib Muhammad Maros &copy; 2026 · AGPL&nbsp;v3
      </span>
      <div style="display:flex; align-items:center; gap:6px;">
        <div style="width:5px; height:5px; border-radius:50%; background:#059669;"></div>
        <span style="font-size:8.5px; font-weight:700; color:#94a3b8; text-transform:uppercase; letter-spacing:0.14em;">
          Powered by Groq
        </span>
      </div>
    </div>
  </div>
</template>

<style>
/*
  .report-prose — global (not scoped) so v-html content picks it up.
  All colours are hex-only to avoid oklch parsing errors.
*/

/* ── Reset inside report ── */
.report-prose { line-height: 1.75; color: #334155; }

/* ── Headings ── */
.report-prose h1,
.report-prose h2,
.report-prose h3,
.report-prose h4 {
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #0f172a;
  margin: 0;
  line-height: 1.25;
}

.report-prose h2 {
  font-size: 15px;
  padding-bottom: 10px;
  margin-top: 40px;
  border-bottom: 1.5px solid #e2e8f0;
}

/* First h2 should have no top margin */
.report-prose h2:first-child { margin-top: 0; }

.report-prose h3 {
  font-size: 13.5px;
  color: #1e293b;
  margin-top: 24px;
}

/* ── Paragraphs ── */
.report-prose p {
  font-size: 13px;
  color: #475569;
  margin: 12px 0 0;
  line-height: 1.8;
}

/* ── Lists ── */
.report-prose ul,
.report-prose ol {
  padding-left: 20px;
  margin: 12px 0 0;
}

.report-prose li {
  font-size: 13px;
  color: #475569;
  line-height: 1.75;
  margin: 5px 0;
}

.report-prose ul li::marker { color: #059669; }
.report-prose ol li::marker { color: #059669; font-weight: 700; }

/* ── Strong ── */
.report-prose strong {
  font-weight: 700;
  color: #1e293b;
}

/* ── Blockquote ── */
.report-prose blockquote {
  border-left: 3px solid #059669;
  background: #f0fdf4;
  padding: 14px 18px;
  border-radius: 0 8px 8px 0;
  margin: 20px 0 0;
}

.report-prose blockquote p {
  margin: 0;
  color: #1e293b;
  font-style: normal;
  font-size: 13px;
}

/* ── Code ── */
.report-prose code {
  background: #f0fdf4;
  color: #059669;
  border-radius: 4px;
  padding: 1px 6px;
  font-size: 12px;
  font-family: ui-monospace, monospace;
  font-weight: 500;
}

/* ── HR ── */
.report-prose hr {
  border: none;
  border-top: 1px solid #e2e8f0;
  margin: 28px 0;
}

/* ── Spacing between sections ── */
.report-prose h2 + p,
.report-prose h2 + ul,
.report-prose h2 + ol {
  margin-top: 14px;
}
</style>
