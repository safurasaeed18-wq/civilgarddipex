
"use client";

import { useState } from "react";

const modules = [
  {
    name: "ConstructionVision AI",
    desc: "AI-powered structural inspection",
    icon: "◈",
    color: "#38bdf8",
    status: "Core Module",
  },
  {
    name: "Material & Estimation",
    desc: "BOQ, quantity takeoff and costing",
    icon: "▦",
    color: "#a78bfa",
    status: "Core Module",
  },
  {
    name: "Project Intelligence",
    desc: "Project progress and performance",
    icon: "◫",
    color: "#34d399",
    status: "Management",
  },
  {
    name: "Safety Intelligence",
    desc: "Site safety and hazard monitoring",
    icon: "⬡",
    color: "#fbbf24",
    status: "Management",
  },
  {
    name: "Infrastructure GIS",
    desc: "Asset mapping and location tracking",
    icon: "◎",
    color: "#fb923c",
    status: "Intelligence",
  },
  {
    name: "Reports & Analytics",
    desc: "Engineering reports and insights",
    icon: "▤",
    color: "#f472b6",
    status: "Intelligence",
  },
];

const menu = [
  ["Overview", "⌂"],
  ["Projects", "▦"],
  ["ConstructionVision AI", "◈"],
  ["Material & Estimation", "▤"],
  ["Inspection Centre", "◎"],
  ["Safety Intelligence", "⬡"],
  ["GIS & Infrastructure", "⌖"],
  ["Reports & Analytics", "▥"],
];

const descriptions: Record<string, string> = {
  Overview: "Your engineering command centre.",
  Projects: "Manage construction projects and monitor progress.",
  "ConstructionVision AI":
    "AI-powered structural inspection and construction monitoring.",
  "Material & Estimation":
    "Material calculations, BOQ, quantity takeoff and costing.",
  "Inspection Centre":
    "Manage structural inspections and inspection records.",
  "Safety Intelligence":
    "Monitor site safety, hazards and compliance.",
  "GIS & Infrastructure":
    "Infrastructure mapping and geographical asset intelligence.",
  "Reports & Analytics":
    "Engineering reports, analytics and performance insights.",
};

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [search, setSearch] = useState("");

  const activeModule = modules.find(
    (module) => module.name === active
  );

  return (
    <main className="min-h-screen bg-[#080e1b] text-slate-100">
      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside className="hidden w-[250px] shrink-0 border-r border-white/[0.07] bg-[#0b1220] lg:flex lg:flex-col">

          <div className="flex h-[76px] items-center gap-3 border-b border-white/[0.07] px-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-2xl text-cyan-400">
              ◈
            </div>

            <div>
              <div className="text-[17px] font-bold tracking-[0.12em]">
                CIVILGUARD
              </div>
              <div className="text-[9px] tracking-[0.24em] text-cyan-400">
                INTELLIGENCE PLATFORM
              </div>
            </div>
          </div>

          <div className="px-4 pt-7">
            <p className="mb-3 px-3 text-[10px] font-semibold tracking-[0.2em] text-slate-500">
              WORKSPACE
            </p>

            <nav className="space-y-1">
              {menu.map(([name, icon]) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setActive(name)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-[12px] transition ${
                    active === name
                      ? "border border-cyan-400/20 bg-cyan-400/10 text-cyan-300"
                      : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span className="w-5 text-center text-lg">
                    {icon}
                  </span>

                  {name}

                  {active === name && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  )}
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-auto p-4">
            <div className="rounded-xl border border-white/[0.08] bg-[#111c2e] p-4">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Platform workspace
              </div>

              <p className="text-[11px] leading-5 text-slate-400">
                Development environment
              </p>

              <div className="mt-3 h-1 rounded-full bg-slate-700">
                <div className="h-1 w-1/3 rounded-full bg-cyan-400" />
              </div>

              <p className="mt-2 text-[10px] text-slate-500">
                MVP development phase
              </p>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <section className="min-w-0 flex-1">

          {/* TOP BAR */}
          <header className="flex min-h-[76px] flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] bg-[#0b1220]/80 px-5 py-4 sm:px-8">

            <div>
              <p className="text-[10px] tracking-[0.2em] text-slate-500">
                CIVILGUARD AI / WORKSPACE
              </p>

              <h1 className="mt-1 text-lg font-semibold">
                {active}
              </h1>
            </div>

            <div className="flex items-center gap-3">

              <div className="hidden items-center rounded-lg border border-white/10 bg-[#111c2e] px-3 sm:flex">
                <span className="text-slate-500">⌕</span>

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search workspace..."
                  className="w-36 bg-transparent px-2 py-2.5 text-xs text-white outline-none placeholder:text-slate-500"
                />
              </div>

              <button
                type="button"
                aria-label="Notifications"
                className="relative rounded-lg border border-white/10 bg-[#111c2e] px-3 py-2 text-slate-300"
              >
                ♧
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-cyan-400" />
              </button>

              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-xs font-bold text-cyan-300">
                CG
              </div>
            </div>
          </header>

          {/* PAGE CONTENT */}
          <div className="mx-auto max-w-[1500px] space-y-7 p-5 sm:p-8">

            {active === "Overview" ? (
              <>
                {/* HERO */}
                <div className="relative overflow-hidden rounded-2xl border border-cyan-400/15 bg-gradient-to-br from-[#122b43] via-[#102036] to-[#111629] p-6 sm:p-9">

                  <div className="pointer-events-none absolute -right-10 -top-24 h-72 w-72 rounded-full border border-cyan-300/10" />

                  <div className="pointer-events-none absolute -right-2 -top-16 h-56 w-56 rounded-full border border-cyan-300/10" />

                  <div className="relative max-w-2xl">

                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.07] px-3 py-1.5 text-[10px] font-semibold tracking-[0.15em] text-cyan-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                      ENGINEERING INTELLIGENCE PLATFORM
                    </div>

                    <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                      Infrastructure,{" "}
                      <span className="text-cyan-300">
                        Intelligently
                      </span>{" "}
                      Managed.
                    </h2>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
                      A unified intelligence platform for infrastructure
                      inspection, construction monitoring, material
                      estimation and engineering decisions.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">

                      <button
                        type="button"
                        onClick={() =>
                          setActive("ConstructionVision AI")
                        }
                        className="rounded-lg bg-cyan-400 px-5 py-3 text-xs font-bold text-[#07111e] transition hover:bg-cyan-300"
                      >
                        Explore InfraSense →
                      </button>

                      <button
                        type="button"
                        onClick={() => setActive("Projects")}
                        className="rounded-lg border border-white/15 bg-white/[0.04] px-5 py-3 text-xs font-semibold text-white hover:bg-white/10"
                      >
                        View Workspace
                      </button>
                    </div>
                  </div>

                  <div className="relative mt-8 flex flex-wrap gap-8 border-t border-white/10 pt-5 sm:mt-0 sm:absolute sm:bottom-8 sm:right-8 sm:border-0 sm:pt-0">
                    <div>
                      <p className="text-[10px] tracking-wider text-slate-400">
                        PLATFORM
                      </p>
                      <p className="mt-1 text-sm font-semibold">
                        CIVILGUARD AI
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] tracking-wider text-slate-400">
                        APPLICATION
                      </p>
                      <p className="mt-1 text-sm font-semibold">
                        InfraSense
                      </p>
                    </div>
                  </div>
                </div>

                {/* SECTION TITLE */}
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-cyan-400">
                      PLATFORM OVERVIEW
                    </p>

                    <h2 className="mt-2 text-xl font-bold">
                      Infrastructure Command Centre
                    </h2>

                    <p className="mt-1 text-xs text-slate-500">
                      Your engineering workspace at a glance.
                    </p>
                  </div>

                  <span className="rounded-lg border border-white/10 bg-[#111c2e] px-3 py-2 text-[10px] text-slate-400">
                    DEVELOPMENT PREVIEW
                  </span>
                </div>

                {/* METRIC CARDS */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    ["Registered Projects", "—", "Connect project database", "◫", "#38bdf8"],
                    ["Inspections", "—", "Inspection records pending", "◎", "#a78bfa"],
                    ["AI Detections", "—", "Model integration pending", "◈", "#34d399"],
                    ["Open Issues", "—", "Issue tracking pending", "△", "#fbbf24"],
                  ].map(([label, value, note, icon, color]) => (
                    <div
                      key={label}
                      className="rounded-xl border border-white/[0.07] bg-[#0e1828] p-5 transition hover:border-white/20"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-slate-400">
                          {label}
                        </p>

                        <span
                          className="text-xl"
                          style={{ color }}
                        >
                          {icon}
                        </span>
                      </div>

                      <p className="mt-5 text-3xl font-bold tracking-tight">
                        {value}
                      </p>

                      <p className="mt-2 text-[10px] text-slate-500">
                        {note}
                      </p>
                    </div>
                  ))}
                </div>

                {/* MODULES */}
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.2em] text-cyan-400">
                        INTELLIGENCE ECOSYSTEM
                      </p>

                      <h2 className="mt-2 text-xl font-bold">
                        Platform Modules
                      </h2>
                    </div>

                    <span className="text-[10px] text-slate-500">
                      6 modules planned
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {modules
                      .filter((m) =>
                        `${m.name} ${m.desc}`
                          .toLowerCase()
                          .includes(search.toLowerCase())
                      )
                      .map((module) => (
                        <button
                          key={module.name}
                          type="button"
                          onClick={() => setActive(module.name)}
                          className="group rounded-xl border border-white/[0.07] bg-[#0e1828] p-5 text-left transition hover:-translate-y-0.5 hover:border-cyan-400/30 hover:bg-[#111e31]"
                        >
                          <div className="flex items-start justify-between">
                            <div
                              className="flex h-11 w-11 items-center justify-center rounded-xl text-2xl"
                              style={{
                                color: module.color,
                                backgroundColor: `${module.color}15`,
                              }}
                            >
                              {module.icon}
                            </div>

                            <span className="rounded-md border border-white/[0.07] px-2 py-1 text-[9px] text-slate-500">
                              {module.status}
                            </span>
                          </div>

                          <h3 className="mt-5 text-sm font-bold text-slate-100">
                            {module.name}
                          </h3>

                          <p className="mt-2 text-xs leading-5 text-slate-400">
                            {module.desc}
                          </p>

                          <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
                            <span className="text-[10px] text-slate-500">
                              Open module
                            </span>

                            <span className="text-sm text-cyan-400 transition group-hover:translate-x-1">
                              →
                            </span>
                          </div>
                        </button>
                      ))}
                  </div>
                </div>

                {/* STATUS AND ARCHITECTURE */}
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

                  <div className="rounded-xl border border-white/[0.07] bg-[#0e1828] p-5">
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-cyan-400">
                      SYSTEM ARCHITECTURE
                    </p>

                    <h3 className="mt-2 text-base font-bold">
                      Technology Stack
                    </h3>

                    <div className="mt-5 space-y-3">
                      {[
                        ["Web Application", "Next.js + React", "Active"],
                        ["Backend API", "FastAPI + Python", "Planned"],
                        ["AI Engine", "YOLO + Computer Vision", "Integration pending"],
                        ["Mobile Application", "React Native", "Planned"],
                        ["Database", "PostgreSQL", "Planned"],
                      ].map(([name, tech, status]) => (
                        <div
                          key={name}
                          className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3 last:border-0"
                        >
                          <div>
                            <p className="text-xs font-semibold">
                              {name}
                            </p>

                            <p className="mt-1 text-[10px] text-slate-500">
                              {tech}
                            </p>
                          </div>

                          <span
                            className={`rounded-md px-2 py-1 text-[9px] ${
                              status === "Active"
                                ? "bg-emerald-400/10 text-emerald-400"
                                : "bg-white/[0.05] text-slate-400"
                            }`}
                          >
                            {status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/[0.07] bg-[#0e1828] p-5">
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-cyan-400">
                      DEVELOPMENT ROADMAP
                    </p>

                    <h3 className="mt-2 text-base font-bold">
                      Implementation Priorities
                    </h3>

                    <div className="mt-6 space-y-5">
                      {[
                        ["01", "Web dashboard foundation", "Current milestone", "#38bdf8"],
                        ["02", "FastAPI backend integration", "Next milestone", "#a78bfa"],
                        ["03", "InfraSense AI integration", "AI application", "#34d399"],
                        ["04", "Material estimation engine", "Engineering module", "#fbbf24"],
                      ].map(([number, title, subtitle, color]) => (
                        <div
                          key={number}
                          className="flex items-center gap-4"
                        >
                          <div
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold"
                            style={{
                              color,
                              backgroundColor: `${color}15`,
                            }}
                          >
                            {number}
                          </div>

                          <div className="min-w-0">
                            <p className="text-xs font-semibold">
                              {title}
                            </p>

                            <p className="mt-1 text-[10px] text-slate-500">
                              {subtitle}
                            </p>
                          </div>

                          <span
                            className="ml-auto h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: color }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* FOOTER */}
                <footer className="flex flex-wrap justify-between gap-2 border-t border-white/[0.07] py-5 text-[10px] text-slate-500">
                  <span>
                    © 2026 CIVILGUARD AI · Infrastructure Intelligence
                  </span>

                  <span>
                    InfraSense · ConstructionVision Application
                  </span>
                </footer>
              </>
            ) : (

              /* MODULE WORKSPACE */
              <div className="min-h-[500px]">

                <div className="mb-8">
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-cyan-400">
                    CIVILGUARD AI / MODULE WORKSPACE
                  </p>

                  <h2 className="mt-4 text-3xl font-bold">
                    {active}
                  </h2>

                  <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                    {descriptions[active] ||
                      activeModule?.desc ||
                      "Engineering intelligence and management workspace."}
                  </p>
                </div>

                <div className="rounded-2xl border border-cyan-400/15 bg-gradient-to-br from-[#122b43] via-[#102036] to-[#111629] p-7">

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-3xl text-cyan-300">
                    {activeModule?.icon ||
                      menu.find((item) => item[0] === active)?.[1] ||
                      "◈"}
                  </div>

                  <h3 className="mt-6 text-xl font-bold">
                    {active} Workspace
                  </h3>

                  <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
                    This workspace is ready for its dedicated
                    engineering functionality and implementation.
                  </p>

                  <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

                    {[
                      ["Workspace", "Module overview"],
                      ["Integration", "Backend connection pending"],
                      ["Status", "Development"],
                    ].map(([title, value]) => (
                      <div
                        key={title}
                        className="rounded-xl border border-white/10 bg-[#0b1220]/60 p-5"
                      >
                        <p className="text-xs text-slate-500">
                          {title}
                        </p>

                        <p className="mt-3 text-sm font-semibold text-slate-200">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setActive("Overview");
                      setSearch("");
                    }}
                    className="mt-8 rounded-lg bg-cyan-400 px-5 py-3 text-xs font-bold text-[#07111e] transition hover:bg-cyan-300"
                  >
                    ← Back to Overview
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

