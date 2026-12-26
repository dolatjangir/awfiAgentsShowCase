import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import {
  AudioLines, ArrowRight, Briefcase, Building, Building2, CalendarCheck, Check,
  ChevronDown, CircleCheck, FileText, Filter, Globe, Layers, MessageSquareMore,
  Phone, Play, Search, Target, UserRound, UsersRound, Zap, Database,
} from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

const NAV = ["Product", "AI Agents", "CRM", "Automation", "Use Cases", "Resources", "Pricing"];

// Positions are in px inside the 545 x 390 diagram, matching the mockup
const SOURCES = [
  { label: "Job Portals", icon: Globe, y: 24 },
  { label: "LinkedIn", icon: null, y: 73 },
  { label: "Resumes", icon: FileText, y: 123 },
  { label: "Referrals", icon: UsersRound, y: 173 },
];
const OUTPUTS = [
  { label: "Find & Source Candidates", icon: Search, y: 7 },
  { label: "Screen & Shortlist", icon: Filter, y: 61 },
  { label: "Follow-Up & Engage", icon: MessageSquareMore, y: 114 },
  { label: "Schedule Interviews", icon: CalendarCheck, y: 168 },
];
const PATHS = [
  ...SOURCES.map((s, i) => `M116 ${s.y + 19} C145 ${s.y + 19} 135 ${104 + i * 15} 166 ${104 + i * 15}`),
  ...OUTPUTS.map((o, i) => `M290 ${104 + i * 15} C325 ${104 + i * 15} 305 ${o.y + 20} 346 ${o.y + 20}`),
];
const PEOPLE = [
  { name: "Neha Sharma", role: "Business Analyst", match: 95, img: "neha" },
  { name: "Rohit Verma", role: "BDE", match: 92, img: "rohit" },
  { name: "Priya Mehta", role: "Digital Marketing", match: 90, img: "priya" },
];
const AGENTS = [
  { t: "AI Calling Agent", d: "Call candidates, verify details, assess interest and pre-qualify them.", icon: Phone, bg: "bg-blue-50", tile: "bg-blue-100 text-blue-600" },
  { t: "AI Sourcing Agent", d: "Find relevant candidates from job portals, LinkedIn and other sources.", icon: UserRound, bg: "bg-green-50", tile: "bg-green-100 text-green-600" },
  { t: "AI Screening Agent", d: "Analyze resumes, match with job requirements and shortlist the best fits.", icon: FileText, bg: "bg-violet-50", tile: "bg-violet-100 text-violet-700" },
  { t: "AI Follow-Up Agent", d: "Keep candidates engaged with timely updates, reminders and next steps.", icon: Database, bg: "bg-orange-50", tile: "bg-orange-100 text-orange-500" },
  { t: "AI Genie Agent", d: "Ask about candidates, interview status, hiring pipelines or documents (RAG-based).", icon: CircleCheck, bg: "bg-blue-50", tile: "bg-blue-100 text-blue-600" },
];
const STEPS = [
  { t: "Define Requirement", d: "Add the job role, skills, experience and other hiring criteria.", icon: Briefcase },
  { t: "Find Candidates", d: "AI searches candidates relevant candidates from multiple sources.", icon: Search },
  { t: "Screen & Shortlist", d: "Analyze resumes, match with the job and create a shortlisted list.", icon: FileText },
  { t: "Engage & Follow-Up", d: "Call, message and keep candidates updated automatically.", icon: MessageSquareMore },
  { t: "Schedule & Hire", d: "Coordinate interviews, track progress and move to hiring.", icon: CalendarCheck },
];
const IMPACT = [
  { v: "3x", l: "Faster Hiring", icon: Zap, c: "text-cyan-400" },
  { v: "60%+", l: "Screening Time Saved", icon: UsersRound, c: "text-violet-400" },
  { v: "40%+", l: "Higher Offer Acceptance", icon: Target, c: "text-violet-400" },
  { v: "100%", l: "Organized Candidate Pipeline", icon: Layers, c: "text-violet-300" },
];
const IDEAL = [
  { t: "Recruitment Agencies", icon: Building2 },
  { t: "In-House HR Teams", icon: Building },
  { t: "Staffing & IT Services", icon: UsersRound },
  { t: "BPO / KPO Hiring", icon: Briefcase },
  { t: "Any Business That Hires at Scale", icon: Building },
];

const css = `
@keyframes rc-dash { to { stroke-dashoffset: -24; } }
@keyframes rc-glow { 50% { box-shadow: 0 0 46px 10px rgba(99,102,241,.95); } }
@keyframes rc-step { 0%,20%,100% { border-color: #e0e7ff; box-shadow: var(--shadow-card); } 10% { border-color: var(--brand-purple); box-shadow: var(--shadow-card-hover); } }
@keyframes rc-nudge { 50% { transform: translateX(4px); opacity: .45; } }
.rc-dash { stroke-dasharray: 6 6; animation: rc-dash 1s linear infinite; }
.rc-glow { animation: rc-glow 2.4s ease-in-out infinite; }
.rc-step { animation: rc-step 7.5s ease-in-out infinite; }
.rc-nudge { animation: rc-nudge 1.5s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .rc-dash,.rc-glow,.rc-step,.rc-nudge,.aw-wave { animation: none; } .rc-dot { display: none; } }
`;

function Wave({ className = "" }: { className?: string }) {
  const d = "M0 50 C150 0 350 100 500 50 S850 0 1000 50 S1350 100 1500 50 S1850 0 2000 50 V100 H0Z";
  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-20 overflow-hidden ${className}`}>
      {["", "w2"].map((w) => (
        <svg key={w} viewBox="0 0 2000 100" preserveAspectRatio="none" className={`aw-wave ${w} bottom-0 h-full`}>
          <path d={d} fill="#6d28d9" opacity=".45" />
        </svg>
      ))}
    </div>
  );
}

function Heading({ children }: { children: string }) {
  return (
    <h2 className="flex items-center justify-center gap-5 text-2xl font-extrabold text-[#0b1248]">
      <span className="h-0.5 w-12 bg-violet-600" />{children}<span className="h-0.5 w-12 bg-violet-600" />
    </h2>
  );
}

function Diagram() {
  const pill = "absolute flex items-center gap-2 rounded-xl border border-indigo-200 bg-white px-3 text-xs font-bold text-[#0b1248] shadow-lg";
  return (
    <div className="relative h-[390px] w-[545px] origin-top-left max-sm:scale-[0.6]">
      <svg viewBox="0 0 545 390" className="absolute inset-0" fill="none" aria-hidden>
        {[...PATHS, "M228 189 V229"].map((d, i) => (
          <g key={d}>
            <path d={d} stroke="#6366f1" strokeWidth="6" opacity=".25" />
            <path d={d} stroke={i % 2 ? "#c084fc" : "#38bdf8"} strokeWidth="2" className="rc-dash" />
            <circle r="3.5" fill="#fff" className="rc-dot">
              <animateMotion path={d} dur="2s" begin={`${(i % 4) * 0.4}s`} repeatCount="indefinite" />
            </circle>
          </g>
        ))}
      </svg>
      {SOURCES.map(({ label, icon: Icon, y }) => (
        <div key={label} className={`${pill} left-1.5 h-[38px] w-[110px]`} style={{ top: y }}>
          {Icon ? <Icon className="size-5 text-blue-600" /> : <span className="grid size-5 place-items-center rounded bg-blue-600 text-[11px] text-white">in</span>}
          {label}
        </div>
      ))}
      <div className="rc-glow absolute left-[164px] top-[66px] flex h-[123px] w-32 flex-col items-center justify-center rounded-2xl border-2 border-violet-300 bg-gradient-to-br from-indigo-600 to-[#2a1a8f] text-center text-sm font-bold leading-tight text-white">
        <UsersRound className="mb-2 size-10" />AI Recruitment<br />Engine
      </div>
      {OUTPUTS.map(({ label, icon: Icon, y }) => (
        <div key={label} className={`${pill} left-[344px] h-10 w-[197px] !px-2.5 !text-[11px]`} style={{ top: y }}>
          <Icon className="size-5 shrink-0 text-violet-600" />{label}
          <span className="ml-auto grid size-[18px] shrink-0 place-items-center rounded-full bg-green-500 text-white"><Check className="size-3" strokeWidth={4} /></span>
        </div>
      ))}
      <div className="absolute left-[76px] top-[229px] h-40 w-[417px] rounded-2xl bg-indigo-50 p-3.5 pt-2 shadow-2xl">
        <p className="mb-2 flex items-center gap-2 text-sm font-bold text-[#0b1248]"><UsersRound className="size-5 text-violet-600" />Shortlisted Candidates</p>
        <div className="grid grid-cols-3 gap-3">
          {PEOPLE.map((p) => (
            <div key={p.name} className="flex h-[116px] flex-col items-center rounded-xl bg-white pt-1 text-[#0b1248] shadow">
              <Image src={`/recruitment/${p.img}.png`} alt={p.name} width={50} height={50} className="rounded-full" />
              <b className="text-xs">{p.name}</b>
              <span className="text-[10px]">{p.role}</span>
              <span className="mt-1.5 flex items-center gap-1 rounded-md bg-green-500 px-2 py-0.5 text-[10px] font-semibold text-white"><Check className="size-3" />Match: {p.match}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function RecruitmentPage() {
  const wrap = "mx-auto max-w-7xl px-4";
  const btn = "inline-flex items-center justify-center gap-2 rounded-xl font-bold";
  return (
    <main className={`${inter.className} bg-page-backdrop min-h-screen overflow-x-hidden pb-7`}>
      <style>{css}</style>

   


<section className="relative isolate overflow-hidden bg-gradient-to-br from-[#070b3d] via-[#140f62] to-[#2b148c] text-white">

  <Wave />

  <div className="relative mx-auto flex h-[85vh] w-full max-w-7xl items-center px-6 py-16 lg:px-8 lg:py-12">

    <div className="grid w-full items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">

      {/* Left Content */}
      <div className="relative z-10 max-w-[560px]">

        
        <h1 className="mt-5 text-[clamp(2.3rem,3.7vw,3.5rem)] font-extrabold leading-[1.12] tracking-tight">
          AI for Recruitment
          <br />
          and <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
            Talent Acquisition
          </span>
        </h1>

        <p className="mt-2 max-w-[490px] text-base leading-7 text-indigo-100 lg:text-[17px]">
          Automate candidate sourcing, screening, follow-ups and interview
          coordination — and hire faster, smarter and at scale.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="#"
            className={`${btn} flex h-12 items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 transition hover:bg-blue-500`}
          >
            Book a Demo
            <ArrowRight className="size-4" />
          </Link>

          <Link
            href="#how"
            className={`${btn} flex h-12 items-center justify-center gap-3 rounded-xl border border-white/50 px-7 transition hover:bg-white/10`}
          >
            <Play className="size-4" />
            See It In Action
          </Link>
        </div>

        {/* Benefits */}
        <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-bold text-indigo-50 sm:text-sm">
          {["Faster Hiring", "Better Candidates", "Lower Hiring Cost"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-violet-600">
                <Check className="size-3" strokeWidth={4} />
              </span>
              {t}
            </li>
          ))}
        </ul>

      </div>

      {/* Right Diagram */}
      <div className="relative flex min-w-0 items-center justify-center lg:justify-end">
        <div className="w-full max-w-[640px]">
          <Diagram />
        </div>
      </div>

    </div>
  </div>
</section>


      <section className={`${wrap} pt-5 text-center lg:px-[27px]`}>
        <p className="inline-block rounded-full bg-[var(--bg-lavender-pill)] px-4 py-1 text-xs font-bold text-violet-700">A Complete AI Recruitment Solution</p>
        <h2 className="mt-2 text-[28px] font-extrabold text-[#0b1248]">AI Agents for Your <span className="text-brand-gradient">Hiring Workflow</span></h2>
        <p className="text-[15px] text-[#0b1248]">Run your end-to-end recruitment process with a team of specialized AI agents.</p>
        <div className="mt-4 grid gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
          {AGENTS.map(({ t, d, icon: Icon, bg, tile }) => (
            <article key={t} className={`${bg} shadow-brand-card flex min-h-[178px] flex-col items-center rounded-2xl px-2 py-1 text-[#0b1248]`}>
              <span className={`${tile} grid size-[62px] place-items-center rounded-full`}><Icon className="size-9" /></span>
              <h3 className="my-1 text-sm font-extrabold">{t}</h3>
              <p className="text-xs leading-[19px]">{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how" className={`${wrap} pt-6  lg:px-[27px]`}>
        <Heading>How It Works</Heading>
        <ol className="mt-5 grid gap-[26px] sm:grid-cols-3 lg:grid-cols-5">
          {STEPS.map(({ t, d, icon: Icon }, i) => (
            <li key={t} className="rc-step relative flex min-h-[155px] flex-col items-center rounded-2xl border bg-white px-2 pt-3 text-center text-[#0b1248]" style={{ animationDelay: `${i * 1.5}s` }}>
              <span className="absolute -top-2 left-4 grid size-8 place-items-center rounded-full bg-violet-700 text-xs font-bold text-white">0{i + 1}</span>
              <Icon className="size-9 text-violet-600" />
              <h3 className="mb-1 mt-2 text-[13px] font-extrabold">{t}</h3>
              <p className="text-[11px] leading-[19px]">{d}</p>
              {i < 4 && <ArrowRight className="rc-nudge absolute -right-[23px] top-[70px] hidden size-5 text-violet-700 lg:block" strokeWidth={3} />}
            </li>
          ))}
        </ol>
      </section>

      <section className={`${wrap} pt-9`}>
        <div className="relative grid min-h-[140px] grid-cols-2 items-center gap-y-5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0b0f4a] via-[#1b147a] to-[#5a17c9] p-4 text-white md:grid-cols-[300px_repeat(4,1fr)]">
          <Wave />
          <h2 className="relative col-span-2 pl-7 text-2xl font-extrabold leading-snug md:col-span-1">Business Impact<br />for <span className="text-cyan-400">Recruitment</span></h2>
          {IMPACT.map(({ v, l, icon: Icon, c }) => (
            <div key={l} className="relative flex h-full flex-col items-center justify-center border-l border-white/20 px-2 text-center">
              <Icon className={`${c} size-9`} />
              <b className="text-2xl">{v}</b>
              <span className="text-xs">{l}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={`${wrap} pt-6 lg:px-5`}>
        <Heading>Ideal For</Heading>
        <ul className="mt-3 grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {IDEAL.map(({ t, icon: Icon }) => (
            <li key={t} className="shadow-brand-card flex h-[58px] items-center gap-2.5 rounded-xl border border-indigo-100 bg-white px-3.5 text-xs font-bold text-[#0b1248]">
              <Icon className="size-8 shrink-0 text-violet-600" />{t}
            </li>
          ))}
        </ul>
      </section>

      <section className={`${wrap} pt-9`}>
        <div className="bg-cta-banner relative flex min-h-[134px] flex-col items-center justify-between gap-5 overflow-hidden rounded-2xl p-6 text-white md:flex-row md:px-9">
          <Wave />
          <div className="relative flex items-center gap-6">
            <UsersRound className="size-[76px] text-violet-300" strokeWidth={1.5} />
            <h2 className="border-l border-white/30 pl-6 text-2xl font-extrabold leading-snug">Transform Your<br /><span className="text-cyan-400">Hiring with AI</span></h2>
          </div>
          <ul className="relative space-y-2.5 text-xs font-medium">
            {["Find the right candidates faster", "Automate screening and follow-ups", "Build a smarter, organized hiring process"].map((t) => (
              <li key={t} className="flex items-center gap-3"><span className="grid size-[18px] place-items-center rounded-full bg-blue-500"><Check className="size-3" strokeWidth={4} /></span>{t}</li>
            ))}
          </ul>
          <Link href="#" className={`${btn} relative h-11 w-[170px] bg-white text-sm text-[#0b1248]`}>Book a Demo <ArrowRight className="size-4 text-blue-600" /></Link>
        </div>
      </section>
    </main>
  );
}