"use client";

import Link from "next/link";
import { useState } from "react";
import { Inter } from "next/font/google";
import {
  ArrowRight, AudioLines, BarChart3, Check, ChevronDown, ClipboardList, Database, FileText, Headset, Layers,
  Megaphone, Play, Rocket, Settings, Sparkles, Target, UsersRound, Waypoints, Zap,
} from "lucide-react";

const inter = Inter({ subsets: ["latin"] });
const NAV = ["Product", "AI Agents", "CRM", "Automation", "Use Cases", "Resources", "Pricing"];
const STRIP = [
  { t: "Identify Growth Opportunities", icon: Target }, { t: "Find Automation Use Cases", icon: Zap },
  { t: "Get a Personalized AI Roadmap", icon: Layers }, { t: "Estimate Business Impact (ROI)", icon: BarChart3 },
];
const WHY = [
  { t: "Find Right Use Cases", d: "Discover high-impact AI and automation opportunities for your business.", icon: Target, bg: "bg-blue-50", c: "text-blue-600" },
  { t: "Estimate Business Impact", d: "Get a potential ROI, time savings and efficiency gains estimate.", icon: Database, bg: "bg-green-50", c: "text-green-600" },
  { t: "Get a Clear Roadmap", d: "A step-by-step plan to start and scale AI adoption confidently.", icon: Waypoints, bg: "bg-violet-50", c: "text-violet-600" },
  { t: "Make Data-Driven Decisions", d: "Know what to automate, prioritize and implement next for maximum growth.", icon: Rocket, bg: "bg-orange-50", c: "text-orange-500" },
];
const STEPS = [
  { t: "Answer a Few Questions", d: "Tell us about your business, goals and current processes.", icon: ClipboardList },
  { t: "Get an AI Assessment", d: "We analyze your inputs using our AI business intelligence.", icon: BarChart3 },
  { t: "Review Your Report", d: "See AI opportunities, impact and recommendations.", icon: FileText },
  { t: "Plan & Take Action", d: "Discuss with our experts and start your AI journey.", icon: Target },
];
const FIELDS = [
  { l: "Business Industry", p: "Select your industry", req: true, o: ["Real Estate", "Recruitment", "Education", "Healthcare", "E-commerce", "Consulting", "Other"] },
  { l: "Business Size", p: "Select team size", req: true, o: ["1–10", "11–50", "51–200", "201+"] },
  { l: "Main Business Goal", p: "Select a goal", req: true, o: ["Generate more leads", "Improve customer support", "Automate operations", "Increase sales"] },
  { l: "Current Challenges", p: "Select key challenge", req: false, o: ["Slow follow-ups", "Manual data entry", "Low conversions", "Scattered data"] },
];
const AREAS = [
  { t: "Sales & Lead Generation", icon: UsersRound }, { t: "Customer Operations", icon: Headset }, { t: "Marketing & Outreach", icon: Megaphone },
  { t: "Operations & Workflows", icon: Settings }, { t: "Data & Insights", icon: BarChart3 }, { t: "Overall AI Readiness", icon: Layers },
];

const wrap = "mx-auto w-full max-w-7xl px-4 sm:px-6";
const btn = "inline-flex items-center justify-center gap-2 rounded-xl font-bold";
const card = "shadow-brand-card rounded-2xl border border-indigo-100";
const dark = "relative overflow-hidden bg-gradient-to-br from-[#070b3d] via-[#140f62] to-[#3b17a8] text-white";

const Wave = () => (
  <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full" aria-hidden>
    <path d="M0 15C190 100 330 35 520 50S800 85 950 50S1130 20 1200 35V80H0Z" fill="#6d28d9" opacity=".55" />
    <path d="M0 55C220 30 380 85 620 68S960 35 1200 65V80H0Z" fill="#7c3aed" opacity=".5" />
  </svg>
);

const Defs = () => (
  <defs>
    <linearGradient id="as-v" x2="1" y2="1"><stop stopColor="#8b7bff" /><stop offset="1" stopColor="#2d159e" /></linearGradient>
    <linearGradient id="as-p" x2="1" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#d5d5ff" /></linearGradient>
    <linearGradient id="as-r" x2="0" y2="1"><stop stopColor="#a855f7" /><stop offset="1" stopColor="#22d3ee" /></linearGradient>
    <radialGradient id="as-g"><stop stopColor="#8b3dff" stopOpacity=".85" /><stop offset="1" stopColor="#8b3dff" stopOpacity="0" /></radialGradient>
  </defs>
);

const Logo = ({ x, y }: { x: number; y: number }) => (
  <path d={`M${x} ${y - 4}v8M${x + 6} ${y - 9}v18M${x + 12} ${y - 13}v26M${x + 18} ${y - 7}v14`} stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" />
);

function Donut({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g textAnchor="middle" fill="#0b1248" fontWeight="800">
      <circle cx={x} cy={y} r={r} fill="none" stroke="#e4e2ff" strokeWidth="11" />
      <circle cx={x} cy={y} r={r} fill="none" stroke="url(#as-r)" strokeWidth="11" pathLength="100" strokeDasharray="82 18" transform={`rotate(-90 ${x} ${y})`} />
      <text x={x} y={y - 6} fontSize="10">AI Readiness</text>
      <text x={x} y={y + 17} fontSize="22">82%</text>
    </g>
  );
}

function List({ items, x, y, gap }: { items: string[]; x: number; y: number; gap: number }) {
  return (
    <>
      {items.map((t, i) => (
        <g key={t} transform={`translate(${x} ${y + i * gap})`}>
          <circle r="8" fill="#22c55e" />
          <path d="M-4 0l3 3 5-6" fill="none" stroke="#fff" strokeWidth="2" />
          <text x="15" y="4" fontSize="11" fontWeight="700" fill="#0b1248">{t}</text>
          <path d={`M15 ${gap / 2}h135`} stroke="#dcdafa" />
        </g>
      ))}
    </>
  );
}

function HeroArt() {
  return (
    <svg viewBox="500 72 480 330" className="mx-auto w-full max-w-[640px]" role="img" aria-label="Laptop showing a sample AI business assessment">
      <Defs />
      <ellipse cx="760" cy="355" rx="240" ry="48" fill="url(#as-g)" />
      <g transform="matrix(1 -.093 -.125 .883 650 108)">
        <rect x="-10" y="-10" width="320" height="260" rx="16" fill="url(#as-v)" stroke="#c4b5fd" strokeWidth="2.5" />
        <rect width="300" height="240" rx="8" fill="url(#as-p)" />
        <Logo x={22} y={30} />
        <text x="50" y="36" fontSize="17" fontWeight="800" fill="#0b1248">AI Business Assessment</text>
        <List x={24} y={78} gap={30} items={["Business Analysis", "AI Opportunities", "Automation Areas", "ROI & Impact", "Implementation Roadmap"]} />
        <Donut x={237} y={110} r={43} />
        {[20, 34, 50, 66].map((h, i) => <rect key={h} x={204 + i * 20} y={232 - h} width="12" height={h} rx="2" fill="url(#as-v)" />)}
      </g>
      <path d="M621 325L925 351L876 386L505 356Z" fill="url(#as-p)" />
      <path d="M505 356L876 386V394Q872 398 858 397L516 368Q506 366 505 356Z" fill="#5446d6" />
      <path d="M617 333L880 355M598 341L866 364M580 349L850 373" stroke="#5b55c8" strokeWidth="5" strokeDasharray="13 3" />
      <path d="M660 365L735 371L722 380L645 373Z" fill="#9b9ce8" />
      <rect x="543" y="142" width="84" height="84" rx="20" fill="#2d159e" transform="rotate(-6 585 184)" />
      <rect x="536" y="138" width="84" height="84" rx="20" fill="url(#as-v)" stroke="#c4b5fd" strokeWidth="2.5" transform="rotate(-6 578 180)" />
      <text x="578" y="196" textAnchor="middle" fontSize="44" fontWeight="800" fill="#fff">AI</text>
      <path d="M607 94q3 14 16 17-13 3-16 17-3-14-16-17 13-3 16-17ZM630 126q1 7 8 8-7 2-8 9-2-7-9-9 7-1 9-8Z" fill="#e9d5ff" />
    </svg>
  );
}

function ReportArt() {
  return (
    <svg viewBox="540 950 450 260" className="mx-auto w-full max-w-[620px]" role="img" aria-label="Robot presenting a sample AI business report">
      <Defs />
      <ellipse cx="760" cy="1180" rx="220" ry="34" fill="url(#as-g)" opacity=".5" />
      {[18, 9].map((o) => <rect key={o} x={645 + o} y={975 - o} width="310" height="195" rx="14" fill="#c9c6ff" stroke="#fff" transform="rotate(-3 800 1070)" />)}
      <g transform="rotate(-3 800 1070)">
        <rect x="645" y="975" width="310" height="195" rx="14" fill="url(#as-p)" stroke="#a5b4fc" />
        <Logo x={668} y={1004} />
        <text x="698" y="1010" fontSize="16" fontWeight="800" fill="#0b1248">Your AI Business Report</text>
        <Donut x={716} y={1080} r={42} />
        <List x={796} y={1045} gap={30} items={["Business Overview", "Top AI Use Cases", "Expected Impact (ROI)", "Implementation Roadmap"]} />
      </g>
      {/* robot */}
      <path d="M572 1140q35-20 70 0l-6 42q-28 18-58 0Z" fill="url(#as-p)" stroke="#8b8ff0" strokeWidth="2" />
      <path d="M640 1146q30-2 34-34M574 1150q-22 8-20 32" fill="none" stroke="#c7c9ff" strokeWidth="14" strokeLinecap="round" />
      <rect x="566" y="1070" width="88" height="68" rx="31" fill="url(#as-p)" stroke="#8b8ff0" strokeWidth="2" />
      <rect x="578" y="1084" width="66" height="42" rx="19" fill="#120c52" />
      <path d="M591 1104q7-10 14 0M620 1104q7-10 14 0M603 1116q9 6 17 0" fill="none" stroke="#22d3ee" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="556" y="1090" width="13" height="30" rx="6" fill="#4f46e5" />
      <path d="M610 1070v-14" stroke="#8b8ff0" strokeWidth="3" /><circle cx="610" cy="1053" r="5" fill="#4f7cff" />
      <circle cx="607" cy="1160" r="13" fill="#4f46e5" />
      <text x="607" y="1165" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">AI</text>
    </svg>
  );
}

const Heading = ({ children }: { children: string }) => (
  <h2 className="flex items-center justify-center gap-5 text-center text-2xl font-extrabold"><span className="h-0.5 w-10 shrink-0 bg-violet-600" />{children}<span className="h-0.5 w-10 shrink-0 bg-violet-600" /></h2>
);

export default function AssessmentPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className={`${inter.className} bg-page-backdrop min-h-screen overflow-x-hidden pb-8 text-[#0b1248]`}>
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
            <Link href="#" className={`${btn} hidden h-9 border border-indigo-900 px-5 sm:flex`}>Book a Demo</Link>
            <Link href="#" className={`${btn} h-9 bg-blue-600 px-5 text-white`}>Get Started <ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </header>

      <section className={dark}>
        <Wave />
        <div className={`${wrap} relative grid items-center lg:grid-cols-2`}>
          <div className="py-8">
            <p className="inline-flex items-center gap-2 rounded-full bg-indigo-700/60 px-3.5 py-1.5 text-xs font-bold"><BarChart3 className="size-4" />AI Business Assessment</p>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight xl:text-[44px]">Discover How AI Can<br />Grow Your Business<br />with a <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-fuchsia-400 bg-clip-text text-transparent">Free AI Assessment</span></h1>
            <p className="mt-3 max-w-[470px] text-sm leading-6 xl:text-base">Get a personalized business assessment to identify opportunities, automation use cases, expected impact and a clear AI adoption roadmap — in minutes.</p>
            <div className="mt-5 flex flex-wrap gap-5 text-sm">
              <a href="#assessment" className={`${btn} h-11 bg-blue-600 px-6`}>Start Free Assessment <ArrowRight className="size-4" /></a>
              <a href="#how" className={`${btn} h-11 border border-white/70 px-9`}><Play className="size-4" />See How It Works</a>
            </div>
            <ul className="mt-5 flex flex-wrap gap-5 text-xs xl:text-sm">
              {["Takes Only 3–5 Minutes", "Personalized Report", "Actionable Roadmap"].map((t) => (
                <li key={t} className="flex items-center gap-2"><span className="grid size-4 place-items-center rounded-full bg-violet-500"><Check className="size-3" strokeWidth={4} /></span>{t}</li>
              ))}
            </ul>
          </div>
          <HeroArt />
        </div>
      </section>

      <ul className={`${wrap} grid gap-3 py-4 sm:grid-cols-2 lg:grid-cols-4`}>
        {STRIP.map(({ t, icon: Icon }) => (
          <li key={t} className="flex items-center justify-center gap-3 border-indigo-100 text-xs font-bold lg:border-r lg:last:border-0 xl:text-sm"><Icon className="size-8 shrink-0 text-violet-600" />{t}</li>
        ))}
      </ul>

      <section className={`${wrap} pt-3 text-center`}>
        <p className="inline-block rounded-full bg-[var(--bg-lavender-pill)] px-4 py-1 text-xs font-bold text-violet-700">Why Take the Assessment?</p>
        <h2 className="mt-2 text-2xl font-extrabold xl:text-4xl">Turn AI Potential into <span className="text-brand-gradient">Measurable Business Results</span></h2>
        <p className="mt-1 text-sm">A quick and practical way to understand where AI can create the biggest impact in your business.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map(({ t, d, icon: Icon, bg, c }) => (
            <article key={t} className={`${card} ${bg} flex flex-col items-center px-5 py-4`}>
              <Icon className={`${c} size-10`} />
              <h3 className="my-2 text-base font-extrabold">{t}</h3>
              <p className="max-w-[230px] text-xs leading-[18px] xl:text-[13px]">{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how" className={`${wrap} pt-6`}>
        <Heading>How It Works</Heading>
        <ol className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ t, d, icon: Icon }, i) => (
            <li key={t} className={`${card} relative flex flex-col items-center bg-white px-4 py-4 text-center`}>
              <span className="absolute -top-2 left-5 grid size-8 place-items-center rounded-full bg-violet-700 text-xs font-bold text-white">0{i + 1}</span>
              <Icon className="size-9 text-violet-600" />
              <h3 className="mb-1 mt-2 text-sm font-extrabold">{t}</h3>
              <p className="text-xs leading-[18px]">{d}</p>
              {i < 3 && <ArrowRight className="absolute -right-[22px] top-1/2 hidden size-5 text-violet-700 lg:block" strokeWidth={3} />}
            </li>
          ))}
        </ol>
      </section>

      <section id="assessment" className={`${wrap} grid items-center gap-6 pt-6 lg:grid-cols-2`}>
        <div className={`${dark} rounded-2xl p-6`}>
          <h2 className="flex items-center gap-3 text-xl font-extrabold xl:text-2xl"><Sparkles className="size-6 shrink-0 text-violet-300" />Start Your AI Business Assessment</h2>
          <p className="mt-2 text-sm">Answer a few quick questions and get a personalized AI report for your business.</p>
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} onChange={() => setSent(false)} className="mt-4 grid gap-3 sm:grid-cols-2">
            {FIELDS.map(({ l, p, req, o }) => (
              <label key={l} className="text-xs font-bold">{l}{req && <span className="text-pink-400">*</span>}
                <select name={l} required={req} defaultValue="" className="mt-1 h-9 w-full rounded-lg bg-white px-3 font-medium text-[#0b1248]">
                  <option value="" disabled>{p}</option>
                  {o.map((v) => <option key={v}>{v}</option>)}
                </select>
              </label>
            ))}
            <button className={`${btn} bg-brand-gradient h-11 text-sm sm:col-span-2`}><Sparkles className="size-4" />Start Assessment Now <ArrowRight className="size-4" /></button>
            {sent && <p role="status" className="text-xs text-cyan-300 sm:col-span-2">Your selections are complete. Report generation is not connected yet.</p>}
          </form>
        </div>
        <ReportArt />
      </section>

      <section className={`${wrap} pt-6`}>
        <Heading>Assessment Covers Key Business Areas</Heading>
        <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {AREAS.map(({ t, icon: Icon }) => (
            <li key={t} className={`${card} flex items-center gap-3 bg-white px-4 py-3 text-xs font-bold xl:text-[13px]`}><Icon className="size-8 shrink-0 text-violet-600" />{t}</li>
          ))}
        </ul>
      </section>

      <section className={`${wrap} pt-9`}>
        <div className={`${dark} flex min-h-[140px] flex-col items-center gap-6 rounded-2xl p-6 lg:flex-row lg:px-10`}>
          <Wave />
          <BarChart3 className="relative size-16 shrink-0 text-violet-400" />
          <h2 className="relative border-l border-white/20 pl-6 text-2xl font-extrabold leading-8">Ready to Discover Your<br /><span className="text-cyan-400">AI Growth Opportunities?</span></h2>
          <ul className="relative flex-1 space-y-2 text-xs xl:text-sm">
            {["Get a personalized AI assessment report", "Know your AI readiness and ROI potential", "Start with a clear, practical roadmap"].map((t) => (
              <li key={t} className="flex items-center gap-3"><span className="grid size-4 place-items-center rounded-full bg-blue-500"><Check className="size-3" strokeWidth={4} /></span>{t}</li>
            ))}
          </ul>
          <a href="#assessment" className={`${btn} relative h-10 shrink-0 bg-white px-6 text-xs text-[#0b1248]`}>Start Free Assessment <ArrowRight className="size-4" /></a>
        </div>
      </section>
    </main>
  );
}