"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Sparkles,
  Copy,
  Check,
  Loader2,
  AlertTriangle,
  ArrowUpRight,
  Layers,
} from "lucide-react";

interface ApiSnippet {
  title: string;
  description: string;
  code: string;
}

interface Context7Response {
  library_name: string;
  version: string;
  topic: string;
  summary: string;
  key_concepts: string[];
  snippets: ApiSnippet[];
  migration_notes: string[];
  gotchas: string[];
}

export default function Context7Page() {
  const [libraryName, setLibraryName] = useState("Next.js");
  const [version, setVersion] = useState("15");
  const [topic, setTopic] = useState("App Router Server Actions");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Context7Response | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE || "";
      const res = await fetch(`${baseUrl}/api/v1/context7/docs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          library_name: libraryName,
          version,
          topic,
        }),
      });

      if (!res.ok) {
        throw new Error(`Gagal memuat dokumentasi (HTTP ${res.status})`);
      }

      const data: Context7Response = await res.json();
      setResult(data);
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

  const handleCopy = async (code: string, idx: number) => {
    await navigator.clipboard.writeText(code);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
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
            context7 · Active Module
          </span>
        </div>

        <div className="flex items-center gap-4 mb-8 text-amber-50">
          <div className="w-14 h-14 rounded-2xl bg-amber-400 flex items-center justify-center shadow-lg border-2 border-amber-200/70">
            <BookOpen className="w-7 h-7 text-[#2b180a]" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Context7 — Smart Docs Lookup
            </h1>
            <p className="text-amber-100/90 text-sm">
              Referensi API ringkas, contoh kode version-exact, dan catatan
              migrasi.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleLookup}
            className="lg:col-span-4 rounded-2xl bg-[#fff3df] p-6 shadow-md border-2 border-[#e5c294] h-fit"
          >
            <h2 className="text-lg font-bold mb-4 text-[#2b180a]">
              Cari Dokumentasi
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Library / Framework
                </label>
                <input
                  type="text"
                  required
                  value={libraryName}
                  onChange={(e) => setLibraryName(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Versi
                </label>
                <input
                  type="text"
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                  placeholder="mis. 15, 0.115, latest"
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Topik / API
                </label>
                <textarea
                  rows={3}
                  required
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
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
                    Menarik Referensi...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate Cheatsheet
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
            {!result ? (
              <div className="rounded-2xl bg-[#fff3df]/95 p-10 text-center border-2 border-dashed border-[#e5c294]">
                <BookOpen className="w-10 h-10 mx-auto text-[#8b572a] mb-3" />
                <h3 className="text-lg font-bold text-[#2b180a]">
                  Belum ada referensi yang ditarik
                </h3>
                <p className="text-sm text-[#6b4423] mt-1">
                  Masukkan nama library, versi, dan topik di panel kiri.
                </p>
              </div>
            ) : (
              <>
                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h2 className="text-xl font-extrabold text-[#2b180a]">
                      {result.library_name}{" "}
                      <span className="text-[#7a3e16]">v{result.version}</span>
                    </h2>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-200 text-[#5c3012]">
                      {result.topic}
                    </span>
                  </div>
                  <p className="text-sm text-[#4a2e16] leading-relaxed mb-4">
                    {result.summary}
                  </p>
                  <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase text-[#6b4423]">
                    <Layers className="w-4 h-4" />
                    Key Concepts
                  </div>
                  <ul className="space-y-1.5 text-sm text-[#4a2e16] list-disc list-inside">
                    {result.key_concepts.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                {result.snippets.map((snip, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-[#24160b] text-amber-50 p-6 border-2 border-[#7a3e16] shadow-md"
                  >
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <h3 className="text-base font-bold">{snip.title}</h3>
                        <p className="text-xs text-amber-200/80">
                          {snip.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(snip.code, idx)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 shrink-0 cursor-pointer"
                      >
                        {copiedIndex === idx ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Disalin
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Copy
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="text-xs font-mono leading-relaxed overflow-x-auto bg-[#170e07] p-4 rounded-xl border border-amber-900/50 mt-3">
                      <code>{snip.code}</code>
                    </pre>
                  </div>
                ))}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#fff3df] p-5 border-2 border-[#e5c294]">
                    <div className="flex items-center gap-2 font-bold text-[#2b180a] mb-2">
                      <ArrowUpRight className="w-4 h-4 text-[#7a3e16]" />
                      Migration Notes
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#4a2e16] list-disc list-inside">
                      {result.migration_notes.map((note, idx) => (
                        <li key={idx}>{note}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-[#fff3df] p-5 border-2 border-[#e5c294]">
                    <div className="flex items-center gap-2 font-bold text-[#2b180a] mb-2">
                      <AlertTriangle className="w-4 h-4 text-amber-700" />
                      Gotchas
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#4a2e16] list-disc list-inside">
                      {result.gotchas.map((g, idx) => (
                        <li key={idx}>{g}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}