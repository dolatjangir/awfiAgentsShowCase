"use client";

import Link from "next/link";
import { useState } from "react";
import { Inter } from "next/font/google";
import {
  ArrowRight, AudioLines, BarChart3, Bot, BookOpen, Briefcase, Check, ChevronDown, ChevronRight, Clock, Download,
  FileText, Flame, GraduationCap, HeartPulse, Home, Layers, LayoutGrid, Link2, Rocket, Search, Settings,
  ShoppingCart, SquareCheckBig, Star, UsersRound,
} from "lucide-react";

const inter = Inter({ subsets: ["latin"] });
const NAV = ["Product", "AI Agents", "CRM", "Automation", "Use Cases", "Resources", "Pricing"];
const TABS = [
  { t: "All Guides", icon: LayoutGrid }, { t: "Getting Started", icon: Rocket }, { t: "AI Agents", icon: Bot },
  { t: "Automation", icon: Settings }, { t: "Industry Guides", icon: Layers }, { t: "Tools & Integrations", icon: Link2 }, { t: "Templates", icon: FileText },
];
const PERKS = [
  { t: "Step-by-Step Guides", icon: SquareCheckBig }, { t: "Industry Use Cases", icon: Layers }, { t: "Templates & Checklists", icon: Download },
];
const INDUSTRIES = [
  { n: "Real Estate", d: "Automate lead generation, property matching and follow-ups.", icon: Home, c: "bg-blue-100 text-blue-600" },
  { n: "Recruitment", d: "Source, screen and engage candidates with AI.", icon: UsersRound, c: "bg-violet-100 text-violet-600" },
  { n: "Education", d: "Automate enquiries, admissions and student engagement.", icon: GraduationCap, c: "bg-green-100 text-green-600" },
  { n: "Healthcare", d: "Improve patient engagement, appointments and follow-ups.", icon: HeartPulse, c: "bg-fuchsia-100 text-fuchsia-600" },
  { n: "E-commerce", d: "Automate customer support, cart recovery and repeat sales.", icon: ShoppingCart, c: "bg-orange-100 text-orange-500" },
  { n: "Consulting", d: "Generate leads, engage clients and grow your consulting business.", icon: Briefcase, c: "bg-violet-100 text-violet-700" },
];
const STEPS = [
  { t: "How to Set Up an AI Follow-Up Agent (Step-by-Step)", min: 8, cat: "AI Agents" },
  { t: "Create a Lead Generation Workflow with n8n", min: 10, cat: "Automation" },
  { t: "Integrate WhatsApp with Your CRM", min: 7, cat: "Tools & Integrations" },
  { t: "Build an AI Calling Agent for Your Business", min: 12, cat: "AI Agents" },
];
const POPULAR = [
  { t: "AI Agents 101: A Complete Beginner’s Guide", min: 6, icon: UsersRound, c: "bg-violet-100 text-violet-600" },
  { t: "AI Automation for Business: A Practical Roadmap", min: 9, icon: Settings, c: "bg-green-100 text-green-600" },
  { t: "n8n + AI: Build Powerful Business Workflows", min: 10, icon: Bot, c: "bg-violet-100 text-violet-700" },
];

const wrap = "mx-auto w-full max-w-7xl px-4 sm:px-6";
const btn = "inline-flex items-center justify-center gap-2 rounded-xl font-bold";
const card = "shadow-brand-card rounded-2xl border border-indigo-100 bg-white";
const dark = "relative overflow-hidden bg-gradient-to-br from-[#070b3d] via-[#140f62] to-[#3b17a8] text-white";

function Wave() {
  const d = "M0 50 C150 0 350 100 500 50 S850 0 1000 50 S1350 100 1500 50 S1850 0 2000 50 V100 H0Z";
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 overflow-hidden">
      {["", "w2"].map((w) => (
        <svg key={w} viewBox="0 0 2000 100" preserveAspectRatio="none" className={`aw-wave ${w} bottom-0 h-full`}><path d={d} fill="#7c3aed" opacity=".45" /></svg>
      ))}
    </div>
  );
}

const Defs = () => (
  <defs>
    <linearGradient id="cover" x2="1" y2="1"><stop stopColor="#8f7bff" /><stop offset=".5" stopColor="#4f32e0" /><stop offset="1" stopColor="#2a138f" /></linearGradient>
    <linearGradient id="edge" x2="1"><stop stopColor="#6d4cf5" /><stop offset="1" stopColor="#c4b5fd" /></linearGradient>
    <linearGradient id="paper" x2="0" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#d9d6ff" /></linearGradient>
    <radialGradient id="halo"><stop stopColor="#7c3aed" stopOpacity=".85" /><stop offset="1" stopColor="#7c3aed" stopOpacity="0" /></radialGradient>
  </defs>
);

function HeroArt() {
  const orbit = "M512 268C505 215 610 190 740 196S945 230 935 270";
  return (
    <svg viewBox="500 70 490 305" className="mx-auto w-full max-w-[620px]" aria-hidden>
      <Defs />
      <ellipse cx="710" cy="240" rx="220" ry="150" fill="url(#halo)" opacity=".6" />
      <ellipse cx="680" cy="350" rx="190" ry="28" fill="url(#halo)" />
      <path d={orbit} fill="none" stroke="#8b5cf6" strokeWidth="2" opacity=".6" />
      <g className="aw-float">
        {/* rear books */}
        {[54, 36, 18].map((o) => (
          <g key={o} transform={`matrix(1 -.094 -.167 .99 ${598 + o} ${101 + o / 3})`}>
            <rect width="162" height="240" rx="14" fill="url(#cover)" stroke="#a78bfa" strokeWidth="1.5" />
            <path d="M150 12V228" stroke="url(#edge)" strokeWidth="9" strokeLinecap="round" />
          </g>
        ))}
        {/* front book */}
        <g transform="matrix(1 -.094 -.167 .99 598 101)">
          <rect width="162" height="240" rx="14" fill="url(#cover)" stroke="#c4b5fd" strokeWidth="2.5" />
          <path d="M11 6V234" stroke="#fff" strokeOpacity=".25" strokeWidth="3" />
          <text fill="#fff" fontWeight="800" fontSize="35"><tspan x="24" y="45">AI</tspan><tspan x="24" y="78">Guide</tspan></text>
          <path d="M126 14q3 15 17 18-14 3-17 18-3-15-17-18 14-3 17-18Z" fill="none" stroke="#e0d7ff" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="18" y="94" width="128" height="132" rx="10" fill="url(#paper)" />
          {["Plan", "Build", "Automate", "Scale"].map((t, i) => (
            <g key={t} transform={`translate(28 ${106 + i * 29})`}>
              <rect width="18" height="18" rx="4" fill="#4f46e5" />
              <path d="M4 9l3.5 4L14 5" fill="none" stroke="#fff" strokeWidth="2.5" />
              <text x="26" y="14" fontSize="14" fontWeight="800" fill="#1e1b6b">{t} <tspan fill="#5b3df5">✓</tspan></text>
              {i < 3 && <path d="M26 23H106" stroke="#c7c3f5" />}
            </g>
          ))}
        </g>
      </g>
      <path d="M935 270C925 325 790 345 680 335S520 305 512 268" fill="none" stroke="#c084fc" strokeWidth="3" />
      <circle r="4" fill="#fff"><animateMotion path={orbit} dur="5s" repeatCount="indefinite" /></circle>
      {[[882, 88, 62, -8, Settings], [924, 162, 62, 7, BarChart3], [882, 242, 72, 6, Bot]].map((b, i) => {
        const [x, y, s, r, Icon] = b as [number, number, number, number, typeof Bot];
        return (
          <g key={i} className="aw-float" style={{ animationDelay: `${i * 0.8}s` }}>
            <g transform={`rotate(${r} ${x + s / 2} ${y + s / 2})`}>
              <rect x={x + 5} y={y + 4} width={s} height={s} rx="15" fill="#2a138f" />
              <rect x={x} y={y} width={s} height={s} rx="15" fill="url(#cover)" stroke="#c4b5fd" strokeWidth="2" />
              <Icon x={x + 12} y={y + 12} width={s - 24} height={s - 24} color="#fff" />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

function FeaturedBook() {
  return (
    <svg viewBox="0 0 240 230" className="relative mx-auto w-full max-w-[260px]" aria-hidden>
      <Defs />
      <ellipse cx="115" cy="205" rx="115" ry="24" fill="url(#halo)" />
      <g className="aw-float">
        <g transform="matrix(1 -.07 -.16 .99 56 26)">
          <rect x="14" y="3" width="150" height="184" rx="12" fill="url(#edge)" />
          <rect width="156" height="184" rx="12" fill="url(#cover)" stroke="#c4b5fd" strokeWidth="2" />
          <text textAnchor="middle" fill="#fff" fontWeight="800" fontSize="19"><tspan x="78" y="38" fontSize="28">AI</tspan><tspan x="78" y="62">Automation</tspan><tspan x="78" y="84">Guide</tspan></text>
          <circle cx="78" cy="134" r="31" fill="none" stroke="#c4b5fd" strokeWidth="3" />
          <Settings x={57} y={113} width={42} height={42} color="#fff" />
        </g>
      </g>
    </svg>
  );
}

function Title({ children, onAll }: { children: string; onAll: () => void }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="flex items-center gap-3 text-xl font-extrabold xl:text-2xl"><span className="h-0.5 w-10 bg-violet-600" />{children}</h2>
      <button onClick={onAll} className="flex items-center gap-2 text-xs font-bold text-blue-800">View All <ArrowRight className="size-4" /></button>
    </div>
  );
}

export default function GuidesPage() {
  const [tab, setTab] = useState("All Guides");
  const [q, setQ] = useState("");
  const match = (text: string, cat: string) => (tab === "All Guides" || tab === cat) && text.toLowerCase().includes(q.trim().toLowerCase());
  const industries = INDUSTRIES.filter((g) => match(`AI Guide for ${g.n} ${g.d}`, "Industry Guides"));
  const steps = STEPS.filter((s) => match(s.t, s.cat));
  const showAll = () => { setTab("All Guides"); setQ(""); };

  return (
    <main className={`${inter.className} bg-page-backdrop min-h-screen overflow-x-hidden pb-9 text-[#0b1248]`}>
      <header className="bg-white/90">
        <div className={`${wrap} flex h-14 items-center justify-between xl:h-16`}>
          <Link href="/" className="flex items-center gap-1.5">
            <AudioLines className="size-9 text-blue-600" />
            <span className="leading-none"><b className="block text-lg">AWFI</b><small className="text-[10px] font-bold">AI WorksForce</small></span>
          </Link>
          <nav className="hidden gap-[18px] text-xs font-bold lg:flex xl:gap-8 xl:text-sm">
            {NAV.map((n) => <Link key={n} href="#" className="flex items-center gap-0.5">{n}{n !== "CRM" && n !== "Pricing" && <ChevronDown className="size-3" />}</Link>)}
          </nav>
          <div className="flex gap-4 text-xs xl:text-sm">
            <Link href="#" className={`${btn} hidden h-9 border border-indigo-900 px-4 sm:flex`}>Book a Demo</Link>
            <Link href="#" className={`${btn} h-9 bg-blue-600 px-4 text-white`}>Get Started <ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </header>

      <section className={dark}>
        <Wave />
        <div className={`${wrap} relative grid items-center lg:grid-cols-2`}>
          <div className="py-8">
            <p className="inline-flex items-center gap-2 rounded-full bg-indigo-700/60 px-3.5 py-1.5 text-xs font-bold"><BookOpen className="size-4" />Resources <ChevronRight className="size-3" /> AI Guides</p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight xl:text-5xl">AI <span className="bg-gradient-to-r from-indigo-200 to-violet-400 bg-clip-text text-transparent">Guides</span></h1>
            <p className="mt-3 max-w-[460px] text-sm leading-6 xl:text-base">Practical, step-by-step guides to plan, build and scale AI and automation for your business.</p>
            <label className="mt-5 flex h-12 max-w-[480px] items-center gap-3 rounded-full bg-white pl-4 pr-2 text-[#0b1248]">
              <Search className="size-5" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search guides, topics or tools..." aria-label="Search guides" className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
              <a href="#guides" aria-label="Show results" className="grid size-8 place-items-center rounded-full bg-blue-600 text-white"><ArrowRight className="size-4" /></a>
            </label>
            <ul className="mt-4 flex flex-wrap gap-6">
              {PERKS.map(({ t, icon: Icon }) => (
                <li key={t} className="flex items-center gap-3 text-xs font-medium"><span className="grid size-10 place-items-center rounded-lg bg-indigo-600/60"><Icon className="size-6" /></span><span className="max-w-[90px]">{t}</span></li>
              ))}
            </ul>
          </div>
          <HeroArt />
        </div>
      </section>

      <div className={`${wrap} flex flex-wrap justify-between gap-2 py-4`}>
        {TABS.map(({ t, icon: Icon }) => (
          <button key={t} onClick={() => setTab(t)} aria-pressed={tab === t} className={`${btn} shadow-brand-card h-11 rounded-full border px-4 text-xs xl:px-6 ${tab === t ? "bg-brand-gradient border-transparent text-white" : "border-indigo-100 bg-white"}`}>
            <Icon className={`size-5 ${tab === t ? "" : "text-violet-600"}`} />{t}
          </button>
        ))}
      </div>

      <section className={wrap}>
        <div className={`${dark} grid items-center gap-4 rounded-2xl px-6 py-5 lg:grid-cols-[1.5fr_1fr_1fr] xl:px-10`}>
          <Wave />
          <div className="relative">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-3 py-1 text-[11px] font-bold"><Star className="size-3 fill-current" />Featured Guide</span>
            <h2 className="mt-3 text-2xl font-extrabold leading-8 xl:text-[32px] xl:leading-10">The Complete Business Guide to <span className="text-cyan-400">AI Automation</span></h2>
            <p className="mt-2 max-w-[420px] text-xs leading-5 xl:text-sm">A practical, step-by-step guide to identify use cases, set up automation workflows and get real business results.</p>
            <Link href="#" className={`${btn} mt-4 h-9 rounded-full bg-white px-5 text-xs text-[#0b1248]`}>Read the Guide <ArrowRight className="size-4 text-blue-600" /></Link>
          </div>
          <FeaturedBook />
          <ul className="relative space-y-3">
            {["Find the right use cases", "Build your automation workflow", "Integrate with your tools", "Measure and scale results"].map((t) => (
              <li key={t} className="flex h-9 items-center gap-3 rounded-full bg-indigo-100 px-3 text-xs font-bold text-[#0b1248]"><span className="grid size-5 place-items-center rounded-full bg-blue-600 text-white"><Check className="size-3" strokeWidth={4} /></span>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="guides" className={`${wrap} grid items-start gap-5 pt-6 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_370px]`}>
        <div>
          {industries.length > 0 && (
            <>
              <Title onAll={showAll}>Industry AI Guides</Title>
              <div className="mb-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {industries.map(({ n, d, icon: Icon, c }) => (
                  <article key={n} className={`${card} flex flex-col p-4`}>
                    <div className="flex items-center gap-3"><span className={`${c} grid size-12 shrink-0 place-items-center rounded-xl`}><Icon className="size-8" /></span><h3 className="text-sm font-extrabold xl:text-base">AI Guide for<br />{n}</h3></div>
                    <p className="my-3 flex-1 text-xs leading-[18px] xl:text-[13px]">{d}</p>
                    <Link href="#" className="inline-flex w-fit items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold text-blue-700">Read Guide <ArrowRight className="size-3.5" /></Link>
                  </article>
                ))}
              </div>
            </>
          )}
          {steps.length > 0 && (
            <>
              <Title onAll={showAll}>Step-by-Step Guides</Title>
              <ol className="space-y-2">
                {steps.map((s) => (
                  <li key={s.t}>
                    <Link href="#" className={`${card} flex items-center gap-3 px-4 py-2 text-xs font-bold xl:text-sm`}>
                      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-violet-200 text-violet-800">0{STEPS.indexOf(s) + 1}</span>
                      <span className="flex-1">{s.t}</span>
                      <span className="flex shrink-0 items-center gap-1.5 text-[11px] font-medium"><Clock className="size-3.5" />{s.min} min read</span>
                      <ArrowRight className="size-4 text-violet-700" />
                    </Link>
                  </li>
                ))}
              </ol>
            </>
          )}
          {!industries.length && !steps.length && <p className="py-12 text-center text-sm">No guides match. <button onClick={showAll} className="font-bold text-blue-700">Show all guides</button></p>}
        </div>

        <aside className="space-y-5">
          <div className={`${dark} rounded-2xl p-6`}>
            <div className="flex items-center gap-4"><Bot className="size-16 shrink-0 text-blue-200" strokeWidth={1.5} /><h2 className="text-xl font-extrabold leading-6">Build Your<br />AI Workflow<br />Step by Step</h2></div>
            <p className="my-4 text-sm leading-5">Get practical guides, templates and real-world examples to implement AI in your business.</p>
            <button onClick={showAll} className={`${btn} h-10 w-full rounded-full bg-white text-xs text-[#0b1248]`}>Explore All Guides <ArrowRight className="size-4 text-blue-600" /></button>
          </div>
          <div className={`${card} p-5`}>
            <h2 className="flex items-center gap-2 text-lg font-extrabold"><Flame className="size-5 fill-orange-400 text-orange-500" />Popular Guides</h2>
            <ul className="divide-y divide-indigo-100">
              {POPULAR.map(({ t, min, icon: Icon, c }) => (
                <li key={t}>
                  <Link href="#" className="flex items-center gap-3 py-3">
                    <span className={`${c} grid size-11 shrink-0 place-items-center rounded-xl`}><Icon className="size-6" /></span>
                    <span className="flex-1"><b className="block text-xs xl:text-[13px]">{t}</b><span className="mt-1 flex items-center gap-1 text-[11px]"><Clock className="size-3" />{min} min read</span></span>
                    <ChevronRight className="size-4 text-violet-700" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      <section className={`${wrap} pt-9`}>
        <div className={`${dark} flex min-h-[132px] flex-col items-center gap-6 rounded-2xl p-6 md:flex-row md:px-10`}>
          <Wave />
          <BookOpen className="relative size-16 shrink-0 text-violet-400" strokeWidth={1.5} />
          <h2 className="relative border-l border-white/20 pl-6 text-2xl font-extrabold leading-8">Need Help Implementing<br />These <span className="text-cyan-400">AI Guides?</span></h2>
          <p className="relative flex-1 border-white/20 text-sm leading-5 md:border-l md:pl-6">Talk to our team and get a personalized implementation plan for your business.</p>
          <Link href="#" className={`${btn} relative h-10 shrink-0 bg-white px-7 text-xs text-[#0b1248]`}>Book a Demo <ArrowRight className="size-4" /></Link>
        </div>
      </section>
    </main>
  );
}