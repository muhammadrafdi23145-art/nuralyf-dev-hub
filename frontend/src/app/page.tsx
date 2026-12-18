import Link from "next/link";
import {
  Terminal,
  BookOpen,
  Blocks,
  Wrench,
  Bug,
  Database,
  ArrowRight,
} from "lucide-react";

const modules = [
  {
    id: "superpowers",
    title: "Superpowers",
    subtitle: "Full skill pack for planning + TDD",
    href: "/superpowers",
    icon: Terminal,
    status: "ACTIVE",
  },
  {
    id: "context7",
    title: "Context7",
    subtitle: "Pulls live, version-exact docs",
    href: "/context7",
    icon: BookOpen,
    status: "ACTIVE",
  },
  {
    id: "mcp-builder",
    title: "MCP Builder",
    subtitle: "Wire AI to any tool",
    href: "/mcp",
    icon: Blocks,
    status: "ACTIVE",
  },
  {
    id: "skill-creator",
    title: "Skill Creator",
    subtitle: "Scaffold your own skills",
    href: "/skills",
    icon: Wrench,
    status: "ACTIVE",
  },
  {
    id: "webapp-testing",
    title: "Webapp Testing",
    subtitle: "Browser-tests your app",
    href: "/testing",
    icon: Bug,
    status: "ACTIVE",
  },
  {
    id: "dev-mem",
    title: "Dev-Mem",
    subtitle: "Memory across sessions",
    href: "/memory",
    icon: Database,
    status: "ACTIVE",
  },
];

export default function DevHubPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#5c3012] via-[#7a3e16] to-[#4a250d] text-[#2b180a] p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-10 text-amber-50">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/90 flex items-center justify-center shadow-lg border-2 border-amber-200/60">
            <Terminal className="w-8 h-8 text-[#2b180a]" />
          </div>
          <div>
            <span className="inline-block text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 mb-1">
              Department 01 / 07
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight">Developers</h1>
            <p className="text-amber-100/90 text-sm md:text-base">
              Ship code faster, from scaffold to QA. — Nuralyf Group
            </p>
          </div>
        </div>

        {/* Grid 6 Modul */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {modules.map((mod) => {
            const Icon = mod.icon;
            const isActive = mod.status === "ACTIVE";
            return (
              <Link
                key={mod.id}
                href={isActive ? mod.href : "#"}
                className={`group rounded-2xl bg-[#fff3df] p-6 shadow-md border-2 border-[#e5c294] transition-all flex flex-col justify-between ${
                  isActive
                    ? "hover:-translate-y-1 hover:shadow-xl cursor-pointer"
                    : "opacity-75 cursor-not-allowed"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-200/80 flex items-center justify-center text-[#5c3012]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-[#2b180a]">
                        {mod.title}
                      </h2>
                      <p className="text-sm text-[#6b4423]">{mod.subtitle}</p>
                    </div>
                  </div>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                      isActive
                        ? "bg-lime-400 text-[#1d3206]"
                        : "bg-amber-200 text-[#6b4423]"
                    }`}
                  >
                    {mod.status}
                  </span>
                </div>

                <div className="mt-5 pt-3 border-t border-[#e8cfa9] flex items-center justify-between text-xs font-semibold text-[#7a3e16]">
                  <span>FastAPI + Gemini AI</span>
                  <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    {isActive ? "Buka Modul" : "Segera Hadir"}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-10 flex items-center justify-between text-amber-100/80 text-xs">
          <span className="px-4 py-1.5 rounded-full bg-amber-400 text-[#2b180a] font-extrabold">
            Your build team
          </span>
          <span>Powered by Next.js · FastAPI · Gemini AI</span>
        </div>
      </div>
    </main>
  );
}