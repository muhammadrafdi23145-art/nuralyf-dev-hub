# 🛠️ Nuralyf Group — Developers Hub

> **Ship code faster, from scaffold to QA.**  
> Platform produktivitas developer *full-stack* berbasis arsitektur **Vercel Multi-Service (Next.js + FastAPI)** dan **Gemini AI** untuk perencanaan TDD, dokumentasi cepat, *scaffolding* MCP & AI skill, pengujian E2E, dan memori konteks proyek.

🌐 **Live Demo:** [https://nuralyf-dev-hub.vercel.app/](https://nuralyf-dev-hub.vercel.app/)

---

## ✨ Fitur Utama (6 Modul Aktif)

| Modul | Route | Fungsi Utama |
| :--- | :--- | :--- |
| **Superpowers** | `/superpowers` | PRD & TDD Planner: spesifikasi teknis, *task breakdown*, checklist unit test, & starter test code |
| **Context7** | `/context7` | Smart Docs Lookup: referensi API ringkas, contoh kode *version-exact*, catatan migrasi, & *gotchas* |
| **MCP Builder** | `/mcp` | Tool & MCP Schema Generator: JSON Schema, server boilerplate (Python FastMCP / TS), & `mcpServers` config |
| **Skill Creator** | `/skills` | Custom AI Skill Scaffolder: system prompt, behavioral rules, *few-shot example*, & export Markdown/JSON/YAML |
| **Webapp Testing** | `/testing` | E2E Test Generator: test plan, skenario *edge-case*, & skrip Playwright / Cypress siap jalan |
| **Dev-Mem** | `/memory` | Project Context & Session Memory: rangkum catatan mentah menjadi kartu memori & *Reusable Context Prompt* (`localStorage`) |

---

## 🏗️ Arsitektur & Tech Stack

* **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS, Lucide Icons
* **Backend:** Python, FastAPI, Pydantic
* **AI Orchestrator:** Google GenAI SDK (`gemini-3.5-flash-lite`) dengan *Structured JSON Output* & *Graceful Fallback*
* **Deployment:** Vercel Multi-Service (`vercel.json` routing `/api/(.*)` → FastAPI & `/(.*)` → Next.js)

---

## 📁 Struktur Proyek

```text
nuralyf-dev-hub/
├── backend/
│   └── app/
│       ├── main.py
│       ├── agents/          # Logika Gemini AI untuk 6 modul
│       └── schemas/         # Validasi Pydantic request/response
├── frontend/
│   └── src/app/
│       ├── page.tsx         # Halaman utama Developers Hub
│       ├── superpowers/
│       ├── context7/
│       ├── mcp/
│       ├── skills/
│       ├── testing/
│       └── memory/
├── requirements.txt
└── vercel.json              # Konfigurasi Vercel Multi-Service
```

---

## 🚀 Menjalankan Secara Lokal

### 1. Backend (FastAPI)
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r ../requirements.txt
uvicorn app.main:app --reload
```
Tambahkan file `backend/.env`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### 2. Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```
Tambahkan file `frontend/.env.local`:
```env
NEXT_PUBLIC_API_BASE=[http://127.0.0.1:8000](http://127.0.0.1:8000)
NEXT_PUBLIC_API_URL=[http://127.0.0.1:8000/api/v1/superpowers/plan](http://127.0.0.1:8000/api/v1/superpowers/plan)
```

Buka **`http://localhost:3000`** di browser.

---

## 📦 Deployment (Vercel)

Proyek ini menggunakan **Vercel Multi-Service** melalui `vercel.json`.  
Pastikan environment variable **`GEMINI_API_KEY`** sudah ditambahkan di **Project Settings → Environment Variables** di Vercel agar seluruh modul menggunakan Gemini AI secara langsung.

---

Built for **Nuralyf Group** · Department 01 / 07 — Developers
