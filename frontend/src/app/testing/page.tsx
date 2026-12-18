"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bug,
  Sparkles,
  Copy,
  Check,
  Loader2,
  Terminal,
  ShieldCheck,
} from "lucide-react";

interface TestScenario {
  id: string;
  title: string;
  type: string;
  expected: string;
}

interface TestingResponse {
  app_url: string;
  framework: string;
  summary: string;
  scenarios: TestScenario[];
  test_script: string;
  run_command: string;
}

export default function WebappTestingPage() {
  const [appUrl, setAppUrl] = useState(
    "https://nuralyf-finance-hub.vercel.app/dcf"
  );
  const [userFlow, setUserFlow] = useState(
    "Buka halaman DCF, ubah nilai Initial FCF menjadi 200000, klik tombol Hitung & Analisis AI, lalu pastikan hasil Enterprise Value muncul."
  );
  const [framework, setFramework] = useState("Playwright (TypeScript)");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<TestingResponse | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE || "";
      const res = await fetch(`${baseUrl}/api/v1/testing/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          app_url: appUrl,
          user_flow: userFlow,
          framework,
        }),
      });

      if (!res.ok) {
        throw new Error(`Gagal membuat test script (HTTP ${res.status})`);
      }

      const data: TestingResponse = await res.json();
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

  const handleCopy = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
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
            webapp-testing · Active Module
          </span>
        </div>

        <div className="flex items-center gap-4 mb-8 text-amber-50">
          <div className="w-14 h-14 rounded-2xl bg-amber-400 flex items-center justify-center shadow-lg border-2 border-amber-200/70">
            <Bug className="w-7 h-7 text-[#2b180a]" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Webapp Testing — E2E Generator
            </h1>
            <p className="text-amber-100/90 text-sm">
              Generate test plan, skenario edge-case, dan skrip browser test
              Playwright/Cypress siap jalan.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleGenerate}
            className="lg:col-span-4 rounded-2xl bg-[#fff3df] p-6 shadow-md border-2 border-[#e5c294] h-fit"
          >
            <h2 className="text-lg font-bold mb-4 text-[#2b180a]">
              Parameter Test
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Target URL
                </label>
                <input
                  type="text"
                  required
                  value={appUrl}
                  onChange={(e) => setAppUrl(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Alur Pengguna (User Flow)
                </label>
                <textarea
                  rows={4}
                  required
                  value={userFlow}
                  onChange={(e) => setUserFlow(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Framework
                </label>
                <select
                  value={framework}
                  onChange={(e) => setFramework(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option>Playwright (TypeScript)</option>
                  <option>Cypress (JavaScript)</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-lime-400 hover:bg-lime-300 text-[#1d3206] font-bold py-2.5 px-4 transition-colors disabled:opacity-60 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Membuat E2E Test...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate Test Script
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
                <Bug className="w-10 h-10 mx-auto text-[#8b572a] mb-3" />
                <h3 className="text-lg font-bold text-[#2b180a]">
                  Belum ada skrip test yang dibuat
                </h3>
                <p className="text-sm text-[#6b4423] mt-1">
                  Masukkan URL dan alur pengguna di panel kiri lalu klik{" "}
                  <span className="font-semibold">Generate Test Script</span>.
                </p>
              </div>
            ) : (
              <>
                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h2 className="text-xl font-extrabold text-[#2b180a]">
                      E2E Test Plan
                    </h2>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-200 text-[#5c3012]">
                      {result.framework}
                    </span>
                  </div>
                  <p className="text-sm text-[#4a2e16] mb-4">{result.summary}</p>
                  <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase text-[#6b4423]">
                    <ShieldCheck className="w-4 h-4" />
                    Test Scenarios
                  </div>
                  <div className="space-y-2">
                    {result.scenarios.map((s) => (
                      <div
                        key={s.id}
                        className="bg-white/80 border border-[#e8cfa9] rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <div>
                          <span className="font-mono text-xs font-bold text-[#5c3012] mr-2">
                            {s.id}
                          </span>
                          <span className="text-sm font-semibold text-[#2b180a]">
                            {s.title}
                          </span>
                          <p className="text-xs text-[#5a3b20] mt-0.5">
                            Expected: {s.expected}
                          </p>
                        </div>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-200 text-[#5c3012] w-fit">
                          {s.type}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#24160b] text-amber-50 p-6 border-2 border-[#7a3e16] shadow-md">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-5 h-5 text-amber-400" />
                      <h3 className="text-base font-bold">
                        Test Script ({result.framework})
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(result.test_script, "script")}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 cursor-pointer"
                    >
                      {copiedKey === "script" ? (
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
                  <pre className="text-xs font-mono leading-relaxed overflow-x-auto bg-[#170e07] p-4 rounded-xl border border-amber-900/50">
                    <code>{result.test_script}</code>
                  </pre>
                  <div className="mt-3 text-xs text-amber-200/90 font-mono bg-[#170e07] px-3 py-2 rounded-lg border border-amber-900/50">
                    Run: {result.run_command}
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