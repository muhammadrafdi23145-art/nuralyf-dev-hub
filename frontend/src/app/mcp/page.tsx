"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Blocks,
  Sparkles,
  Copy,
  Check,
  Loader2,
  Code2,
  Settings,
} from "lucide-react";

interface McpToolDef {
  name: string;
  description: string;
  parameters_json: string;
}

interface McpResponse {
  tool_name: string;
  summary: string;
  tools: McpToolDef[];
  server_code: string;
  client_config_json: string;
}

export default function McpBuilderPage() {
  const [toolName, setToolName] = useState("weather-mcp");
  const [description, setDescription] = useState(
    "Ambil data cuaca terkini dan prakiraan 5 hari berdasarkan nama kota."
  );
  const [language, setLanguage] = useState("Python (FastMCP)");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<McpResponse | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE || "";
      const res = await fetch(`${baseUrl}/api/v1/mcp/build`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tool_name: toolName,
          description,
          language,
        }),
      });

      if (!res.ok) {
        throw new Error(`Gagal membuat MCP schema (HTTP ${res.status})`);
      }

      const data: McpResponse = await res.json();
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
            mcp-builder · Active Module
          </span>
        </div>

        <div className="flex items-center gap-4 mb-8 text-amber-50">
          <div className="w-14 h-14 rounded-2xl bg-amber-400 flex items-center justify-center shadow-lg border-2 border-amber-200/70">
            <Blocks className="w-7 h-7 text-[#2b180a]" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              MCP Builder — Tool & Schema Generator
            </h1>
            <p className="text-amber-100/90 text-sm">
              Generate JSON Schema, server boilerplate, dan konfigurasi client
              MCP siap pakai.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleGenerate}
            className="lg:col-span-4 rounded-2xl bg-[#fff3df] p-6 shadow-md border-2 border-[#e5c294] h-fit"
          >
            <h2 className="text-lg font-bold mb-4 text-[#2b180a]">
              Konfigurasi MCP Server
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Nama Server / Tool
                </label>
                <input
                  type="text"
                  required
                  value={toolName}
                  onChange={(e) => setToolName(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6b4423] mb-1">
                  Deskripsi & Aksi Tool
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
                  Bahasa / Framework
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full rounded-xl border border-[#d6b180] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option>Python (FastMCP)</option>
                  <option>TypeScript (MCP SDK)</option>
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
                    Membangun MCP...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate MCP Server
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
                <Blocks className="w-10 h-10 mx-auto text-[#8b572a] mb-3" />
                <h3 className="text-lg font-bold text-[#2b180a]">
                  Belum ada MCP Server yang dibuat
                </h3>
                <p className="text-sm text-[#6b4423] mt-1">
                  Isi spesifikasi tool di panel kiri lalu klik{" "}
                  <span className="font-semibold">Generate MCP Server</span>.
                </p>
              </div>
            ) : (
              <>
                <div className="rounded-2xl bg-[#fff3df] p-6 border-2 border-[#e5c294] shadow-md">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h2 className="text-xl font-extrabold text-[#2b180a]">
                      {result.tool_name}
                    </h2>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-200 text-[#5c3012]">
                      {language}
                    </span>
                  </div>
                  <p className="text-sm text-[#4a2e16] mb-4">{result.summary}</p>
                  <div className="space-y-3">
                    {result.tools.map((t, idx) => (
                      <div
                        key={idx}
                        className="bg-white/80 border border-[#e8cfa9] rounded-xl p-3"
                      >
                        <div className="font-mono text-xs font-bold text-[#5c3012]">
                          {t.name}
                        </div>
                        <p className="text-xs text-[#4a2e16] mt-0.5 mb-2">
                          {t.description}
                        </p>
                        <pre className="text-[11px] font-mono bg-[#f8e7cc] p-2 rounded-lg overflow-x-auto">
                          {t.parameters_json}
                        </pre>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#24160b] text-amber-50 p-6 border-2 border-[#7a3e16] shadow-md">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Code2 className="w-5 h-5 text-amber-400" />
                      <h3 className="text-base font-bold">Server Boilerplate</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(result.server_code, "server")}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 cursor-pointer"
                    >
                      {copiedKey === "server" ? (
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
                    <code>{result.server_code}</code>
                  </pre>
                </div>

                <div className="rounded-2xl bg-[#24160b] text-amber-50 p-6 border-2 border-[#7a3e16] shadow-md">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Settings className="w-5 h-5 text-amber-400" />
                      <h3 className="text-base font-bold">
                        Client Config (mcpServers)
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(result.client_config_json, "config")
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 cursor-pointer"
                    >
                      {copiedKey === "config" ? (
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
                    <code>{result.client_config_json}</code>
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