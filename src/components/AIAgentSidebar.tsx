"use client";

import React from "react";

interface Props {
  selectedAgent?: { name?: string; type?: string } | null;
}
  
/** Compact, presentation-only information panel for the Mining Agent demo. */
const AIAgentSidebar: React.FC<Props> = ({ selectedAgent }) => (
  <aside className="hidden lg:flex w-[250px] shrink-0 flex-col overflow-hidden border-r border-white/10 bg-[#0d1117] text-slate-300">
    <div className="relative px-5 py-6">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-700 text-xl shadow-lg shadow-sky-900/40">✦</div>
      <p className="text-sm font-semibold text-white">{selectedAgent?.name || "Social Mining Agent"}</p>
      <p className="mt-1 text-[10px] font-mono text-slate-500">mining agent · demo v1.0</p>
      <span className="mt-3 inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 text-[9px] font-semibold text-emerald-300">DEMO MODE</span>
    </div>
    <div className="mx-5 h-px bg-white/10" />
    <section className="px-5 py-5">
      <p className="mb-3 text-[9px] font-bold uppercase tracking-[.18em] text-slate-500">How it works</p>
      {[
        ["01", "Choose a social source"],
        ["02", "Run a sample data scan"],
        ["03", "Explore trends and intent"],
        ["04", "Review growth opportunities"],
      ].map(([step, label]) => (
        <div key={step} className="mb-3 flex items-start gap-3">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-sky-400/20 bg-sky-400/10 text-[9px] font-bold text-sky-300">{step}</span>
          <p className="pt-1 text-[11px] leading-snug text-slate-400">{label}</p>
        </div>
      ))}
    </section>
    <div className="mx-5 h-px bg-white/10" />
    <section className="px-5 py-5">
      <p className="mb-3 text-[9px] font-bold uppercase tracking-[.18em] text-slate-500">Capabilities</p>
      {["Demand signal detection", "Audience sentiment analysis", "Trend identification", "Opportunity recommendations", "Engagement insights"].map(item => (
        <p key={item} className="mb-2 flex items-center gap-2 text-[10.5px] text-slate-400"><span className="h-1 w-1 rounded-full bg-sky-400" />{item}</p>
      ))}
    </section>
    <div className="mt-auto border-t border-white/10 px-5 py-4 text-[10px] text-slate-500">All displayed results are sample data.</div>
  </aside>
);

export default AIAgentSidebar;
