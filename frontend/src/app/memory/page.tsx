"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Database,
  Sparkles,
  Copy,
  Check,
  Loader2,
  Trash2,
  Tag,
} from "lucide-react";

interface MemoryItem {
  id: string;
  project_name: string;
  title: string;
  summary: string;
  key_decisions: string[];
  tags: string[];
  reusable_context_prompt: string;
  created_at: string;
}

const STORAGE_KEY = "nuralyf_dev_mem_items";

export default function DevMemPage() {
  const [projectName, setProjectName] = useState("Nuralyf Developers Hub");
  const [rawNotes, setRawNotes] = useState(
    "Kita pakai Vercel Multi-Service dengan Next.js App Router dan FastAPI. Semua route API lewat /api/v1/*. Fallback offline wajib ada jika GEMINI_API_KEY tidak tersedia."
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [memories, setMemories] = useState<MemoryItem[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setMemories(JSON.parse(saved));
    } catch {
      // Abaikan jika storage tidak tersedia
    }
  }, []);

  const persist = (items: MemoryItem[]) => {
    setMemories(items);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Abaikan error quota
    }
  };

  const handleDistillAndSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE || "";
      const res = await fetch(`${baseUrl}/api/v1/memory/distill`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          project_name: projectName,
          raw_notes: rawNotes,
        }),
      });

      if (!res.ok) {
        throw new Error(`Gagal merangkum memori (HTTP ${res.status})`);
      }

      const data = await res.json();
      const newItem: MemoryItem = {
        id: crypto.randomUUID(),
        ...data,
        created_at: new Date().toLocaleString("id-ID"),
      };
      persist([newItem, ...memories]);
      setRawNotes("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat menghubungi backend."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id: string) => {
    persist(memories.filter((m) => m.id !== id));
  };

  const handleCopy = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#5c3012] via-[#7a3e16] to-[#4a250d] text-[#2b180a] p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6 text-amber-50">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold hover:text-amber-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Developers Hub
          </Link>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-lime-400 text-[#1d3206]">
            dev-mem · Active Module
          </span>
        </div>

        <div className="flex items-center gap-4 mb-8 text-amber-50">
          <div className="w-14 h-14 rounded-2xl bg-amber-400 flex items-center justify-center shadow-lg border-2 border-amber-200/70">
            <Database className="w-7 h-7 text-[#2b180a]" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Dev-Mem — Project Context & Memory
            </h1>
            <p className="text-amber-100/90 text-sm">
              Rangkum dan simpan keputusan teknis penting agar bisa langsung
              dipakai ulang di sesi berikutnya.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleDistillAndSave}
            className="lg:col-span-4 rounded-2xl bg-[#fff3df] p-6 shadow-md border-2 border-[#e5c294] h-fit"
          >
            <h2 className="text-lg font-bold mb-4 text-[#2b180a]">
              Simpan Memori Baru
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Nama Proyek
                </label>
                <input
                  type="text"
                  required
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Catatan Mentah / Keputusan Teknis
                </label>
                <textarea
                  rows={5}
                  required
                  value={rawNotes}
                  onChange={(e) => setRawNotes(e.target.value)}
                  placeholder="Tulis keputusan arsitektur, konvensi API, atau snippet penting..."
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-lime-400 hover:bg-lime-300 text-[#1d3206] font-bold py-2.5 px-4 transition-colors disabled:opacity-60 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Merangkum & Menyimpan...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Distill & Save Memory
                  </>
                )}
              </button>

              {error && (
                <p className="text-xs font-semibold text-red-700 bg-red-100 border border-red-200 rounded-lg p-3">
                  {error}
                </p>
              )}
            </div>
          </form>

          <div className="lg:col-span-8 space-y-5">
            {memories.length === 0 ? (
              <div className="rounded-2xl bg-[#fff3df]/95 p-10 text-center border-2 border-dashed border-[#e5c294]">
                <Database className="w-10 h-10 mx-auto text-[#8b572a] mb-3" />
                <h3 className="text-lg font-bold text-[#2b180a]">
                  Belum ada memori tersimpan
                </h3>
                <p className="text-sm text-[#6b4423] mt-1">
                  Tambahkan catatan proyek di panel kiri untuk dirangkum oleh AI
                  dan disimpan di browser-mu.
                </p>
              </div>
            ) : (
              memories.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md space-y-3"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold uppercase text-[#7a3e16]">
                        {item.project_name} · {item.created_at}
                      </span>
                      <h3 className="text-lg font-extrabold text-[#2b180a]">
                        {item.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="text-red-700 hover:bg-red-100 p-1.5 rounded-lg cursor-pointer"
                      title="Hapus memori"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-sm text-[#4a2e16]">{item.summary}</p>

                  <ul className="list-disc list-inside text-xs text-[#4a2e16] space-y-1">
                    {item.key_decisions.map((d, idx) => (
                      <li key={idx}>{d}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((t, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-200 text-[#5c3012]"
                      >
                        <Tag className="w-3 h-3" />
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="rounded-xl bg-[#24160b] text-amber-50 p-4 border border-[#7a3e16]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-amber-300">
                        Reusable Context Prompt
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(item.reusable_context_prompt, item.id)
                        }
                        className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 cursor-pointer"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check className="w-3 h-3" /> Disalin
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" /> Copy
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="text-xs font-mono whitespace-pre-wrap leading-relaxed text-amber-50/90">
                      {item.reusable_context_prompt}
                    </pre>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
}