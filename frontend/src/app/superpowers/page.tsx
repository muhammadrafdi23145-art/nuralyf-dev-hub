"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Terminal,
  Sparkles,
  CheckCircle2,
  Copy,
  Check,
  Loader2,
  ListTodo,
  ShieldCheck,
  Code2,
} from "lucide-react";

interface TaskItem {
  phase: string;
  task: string;
  priority: string;
}

interface TestCase {
  id: string;
  scenario: string;
  expected_result: string;
  type: string;
}

interface SuperpowersResponse {
  feature_name: string;
  summary: string;
  architecture_notes: string[];
  tasks: TaskItem[];
  tdd_checklist: TestCase[];
  starter_test_code: string;
}

export default function SuperpowersPage() {
  const [featureName, setFeatureName] = useState("User Authentication with JWT");
  const [description, setDescription] = useState(
    "Login, register, refresh token, dan proteksi route API berdasarkan role."
  );
  const [techStack, setTechStack] = useState("Next.js + FastAPI + PostgreSQL");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<SuperpowersResponse | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "/api/v1/superpowers/plan";
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          feature_name: featureName,
          description,
          tech_stack: techStack,
        }),
      });

      if (!res.ok) {
        throw new Error(`Gagal memuat rencana (HTTP ${res.status})`);
      }

      const data: SuperpowersResponse = await res.json();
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

  const handleCopyCode = async () => {
    if (!result?.starter_test_code) return;
    await navigator.clipboard.writeText(result.starter_test_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const priorityBadge = (priority: string) => {
    const p = priority.toLowerCase();
    if (p.includes("high")) return "bg-red-200 text-red-900";
    if (p.includes("medium")) return "bg-amber-200 text-amber-900";
    return "bg-emerald-200 text-emerald-900";
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#5c3012] via-[#7a3e16] to-[#4a250d] text-[#2b180a] p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        {/* Top Navigation */}
        <div className="flex items-center justify-between mb-6 text-amber-50">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold hover:text-amber-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Developers Hub
          </Link>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-lime-400 text-[#1d3206]">
            superpowers · Active Module
          </span>
        </div>

        {/* Header */}
        <div className="flex items-center gap-4 mb-8 text-amber-50">
          <div className="w-14 h-14 rounded-2xl bg-amber-400 flex items-center justify-center shadow-lg border-2 border-amber-200/70">
            <Terminal className="w-7 h-7 text-[#2b180a]" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Superpowers — PRD & TDD Planner
            </h1>
            <p className="text-amber-100/90 text-sm">
              Ubah ide fitur menjadi spesifikasi teknis, task breakdown, TDD
              checklist, dan starter test code.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Form Input */}
          <form
            onSubmit={handleGenerate}
            className="lg:col-span-4 rounded-2xl bg-[#fff3df] p-6 shadow-md border-2 border-[#e5c294] h-fit"
          >
            <h2 className="text-lg font-bold mb-4 text-[#2b180a]">
              Parameter Fitur
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Nama Fitur
                </label>
                <input
                  type="text"
                  required
                  value={featureName}
                  onChange={(e) => setFeatureName(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Deskripsi & Alur
                </label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Tech Stack
                </label>
                <input
                  type="text"
                  value={techStack}
                  onChange={(e) => setTechStack(e.target.value)}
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
                    Menyusun Rencana...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate PRD & TDD Plan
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

          {/* Output Panel */}
          <div className="lg:col-span-8 space-y-5">
            {!result ? (
              <div className="rounded-2xl bg-[#fff3df]/95 p-10 text-center border-2 border-dashed border-[#e5c294]">
                <Terminal className="w-10 h-10 mx-auto text-[#8b572a] mb-3" />
                <h3 className="text-lg font-bold text-[#2b180a]">
                  Belum ada rencana yang dibuat
                </h3>
                <p className="text-sm text-[#6b4423] mt-1">
                  Isi detail fitur di panel kiri lalu klik{" "}
                  <span className="font-semibold">Generate PRD & TDD Plan</span>.
                </p>
              </div>
            ) : (
              <>
                {/* Summary & Architecture Notes */}
                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h2 className="text-xl font-extrabold text-[#2b180a]">
                      {result.feature_name}
                    </h2>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-200 text-[#5c3012]">
                      Technical Spec
                    </span>
                  </div>
                  <p className="text-sm text-[#4a2e16] leading-relaxed mb-4">
                    {result.summary}
                  </p>
                  <div className="space-y-2">
                    {result.architecture_notes.map((note, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-xs text-[#4a2e16] bg-amber-100/80 rounded-lg p-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{note}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Task Breakdown */}
                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <div className="flex items-center gap-2 mb-4">
                    <ListTodo className="w-5 h-5 text-[#7a3e16]" />
                    <h3 className="text-lg font-bold text-[#2b180a]">
                      Task Breakdown
                    </h3>
                  </div>
                  <div className="space-y-2.5">
                    {result.tasks.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white/80 border border-[#e8cfa9] rounded-xl p-3"
                      >
                        <div>
                          <span className="text-[11px] font-bold text-[#7a3e16] uppercase">
                            {item.phase}
                          </span>
                          <p className="text-sm font-medium text-[#2b180a]">
                            {item.task}
                          </p>
                        </div>
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full w-fit ${priorityBadge(
                            item.priority
                          )}`}
                        >
                          {item.priority}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* TDD Checklist */}
                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <div className="flex items-center gap-2 mb-4">
                    <ShieldCheck className="w-5 h-5 text-[#7a3e16]" />
                    <h3 className="text-lg font-bold text-[#2b180a]">
                      TDD Test Checklist
                    </h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-[#e0be8c] text-xs uppercase text-[#6b4423]">
                          <th className="py-2 pr-3">ID</th>
                          <th className="py-2 pr-3">Skenario</th>
                          <th className="py-2 pr-3">Expected Result</th>
                          <th className="py-2">Tipe</th>
                        </tr>
                      </thead>
                      <tbody>
                        {result.tdd_checklist.map((tc) => (
                          <tr
                            key={tc.id}
                            className="border-b border-[#f0dcc0] last:border-0"
                          >
                            <td className="py-2.5 pr-3 font-mono text-xs font-bold text-[#5c3012]">
                              {tc.id}
                            </td>
                            <td className="py-2.5 pr-3 text-[#2b180a]">
                              {tc.scenario}
                            </td>
                            <td className="py-2.5 pr-3 text-[#5a3b20]">
                              {tc.expected_result}
                            </td>
                            <td className="py-2.5">
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-200 text-[#5c3012]">
                                {tc.type}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Starter Test Code */}
                <div className="rounded-2xl bg-[#24160b] text-amber-50 p-6 border-2 border-[#7a3e16] shadow-md">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Code2 className="w-5 h-5 text-amber-400" />
                      <h3 className="text-base font-bold">Starter Test Code</h3>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 cursor-pointer"
                    >
                      {copied ? (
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
                    <code>{result.starter_test_code}</code>
                  </pre>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}