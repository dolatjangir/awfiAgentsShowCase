import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import {
  AudioLines, ArrowRight, BarChart3, Briefcase, CalendarCheck, CalendarDays, Check, ChevronDown, FileSearch,
  Handshake, Layers, Leaf, Mail, Megaphone, Phone, Play, Search, Send, Settings, Target, TrendingUp,
  UserSearch, UsersRound, Zap,
} from "lucide-react";

const inter = Inter({ subsets: ["latin"] });
const NAV = ["Product", "AI Agents", "CRM", "Automation", "Use Cases", "Resources", "Pricing"];

// positions are px inside the 575 x 370 diagram
const CARDS = [
  { t: "Find Prospects", icon: UserSearch, left: 14, top: 28, w: 162, r: -6 },
  { t: "Schedule & Engage", icon: CalendarDays, left: 0, top: 108, w: 176, r: -6 },
  { t: "Schedule Meetings", icon: Send, left: 394, top: 14, w: 176, r: 5 },
  { t: "Track Deals in CRM", icon: BarChart3, left: 390, top: 108, w: 182, r: 5 },
];
const LINKS = [
  "M221 76 C195 76 205 50 172 50", "M221 112 C195 112 205 128 172 128",
  "M349 70 C378 70 368 38 398 38", "M349 112 C376 112 366 130 394 130", "M285 149 V178",
];
const AGENTS = [
  { t: "AI Calling Agent", d: "Connect with prospects, qualify interest and schedule consultation meetings.", icon: Phone, bg: "bg-blue-50", tile: "bg-blue-100 text-blue-600" },
  { t: "AI Lead Generation Agent", d: "Find and research relevant businesses, decision-makers and high-fit opportunities.", icon: Target, bg: "bg-green-50", tile: "bg-green-100 text-green-600" },
  { t: "AI Meeting Agent", d: "Automate meeting scheduling, reminders and rescheduling with clients.", icon: CalendarCheck, bg: "bg-violet-50", tile: "bg-violet-100 text-violet-700" },
  { t: "AI Outreach Agent", d: "Run personalized multi-channel outreach (Email / WhatsApp / LinkedIn) and follow-ups.", icon: Mail, bg: "bg-orange-50", tile: "bg-orange-100 text-orange-500" },
  { t: "AI Genie Agent", d: "Ask about leads, client interactions, proposals or documents (RAG-based) from your CRM and files.", icon: FileSearch, bg: "bg-blue-50", tile: "bg-blue-100 text-blue-600" },
];
const STEPS = [
  { t: "Find & Identify", d: "Discover relevant companies and decision-makers.", icon: Search },
  { t: "Outreach & Engage", d: "Send personalized messages, start conversations and qualify leads.", icon: Mail },
  { t: "Schedule Meetings", d: "Book consultations automatically based on mutual availability.", icon: CalendarDays },
  { t: "Nurture & Follow-Up", d: "Keep prospects engaged with timely follow-ups, content and proposals.", icon: UsersRound },
  { t: "Convert & Grow", d: "Track the pipeline in CRM, close more deals and build long-term client relationships.", icon: BarChart3 },
];
const CASES = [
  { t: "Management Consulting", icon: Settings },
  { t: "IT & Technology Consulting", icon: BarChart3 },
  { t: "HR & Talent Consulting", icon: UsersRound },
  { t: "Business & Growth Consulting", icon: TrendingUp },
  { t: "Marketing Consulting", icon: Megaphone },
  { t: "Strategy & Operations", icon: Leaf },
];
const IMPACT = [
  { v: "3x", l: "More Qualified Leads", icon: Zap, c: "text-cyan-400" },
  { v: "50%+", l: "Shorter Sales Cycle", icon: Handshake, c: "text-violet-400" },
  { v: "40%+", l: "Higher Conversion Rate", icon: UsersRound, c: "text-cyan-400" },
  { v: "100%", l: "Organized Client & Deal Data", icon: Layers, c: "text-violet-400" },
];

const css = `
@keyframes co-dash { to { stroke-dashoffset: -24; } }
@keyframes co-step { 0%,20%,100% { border-color: #e0e7ff; box-shadow: var(--shadow-card); } 10% { border-color: var(--brand-purple); box-shadow: var(--shadow-card-hover); } }
@keyframes co-nudge { 50% { transform: translateX(4px); opacity: .45; } }
@keyframes co-float { 50% { translate: 0 -6px; } }
.co-dash { stroke-dasharray: 6 6; animation: co-dash 1s linear infinite; }
.co-step { animation: co-step 7.5s ease-in-out infinite; }
.co-nudge { animation: co-nudge 1.5s ease-in-out infinite; }
.co-float { animation: co-float 4s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { [class*="co-"], .aw-wave { animation: none; } .co-dot { display: none; } }
`;

function Wave() {
  const d = "M0 50 C150 0 350 100 500 50 S850 0 1000 50 S1350 100 1500 50 S1850 0 2000 50 V100 H0Z";
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 overflow-hidden">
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
    <h2 className="flex items-center justify-center gap-5 text-center text-2xl font-extrabold text-[#0b1248] xl:text-3xl">
      <span className="h-0.5 w-12 shrink-0 bg-violet-600" />{children}<span className="h-0.5 w-12 shrink-0 bg-violet-600" />
    </h2>
  );
}

function Diagram() {
  return (
    <div className="relative h-[370px] w-[575px] origin-top-left max-sm:scale-[0.57] xl:scale-[1.2]">
      <Image src="/consulting/desk.png" alt="Laptop with a rising growth chart beside a plant, mug and books" width={560} height={220} priority className="absolute left-[8px] top-[150px] max-w-none" />
      <svg viewBox="0 0 575 370" className="absolute inset-0" fill="none" aria-hidden>
        {LINKS.map((d, i) => (
          <g key={d}>
            <path d={d} stroke="#8b5cf6" strokeWidth="6" opacity=".25" />
            <path d={d} stroke="#c084fc" strokeWidth="2" className="co-dash" />
            <circle r="3.5" fill="#fff" className="co-dot">
              <animateMotion path={d} dur="2s" begin={`${i * 0.35}s`} repeatCount="indefinite" />
            </circle>
          </g>
        ))}
      </svg>
      <div className="absolute left-[221px] top-[41px] flex h-[108px] w-[128px] flex-col items-center justify-center rounded-2xl border-2 border-violet-300 bg-gradient-to-br from-indigo-600 to-violet-800 text-center text-sm font-extrabold leading-[18px] shadow-[0_0_30px_rgba(167,139,250,.8)]">
        <UsersRound className="mb-1 size-10" />AI Consulting<br />Agent
      </div>
      {CARDS.map(({ t, icon: Icon, left, top, w, r }, i) => (
        <div key={t} className=" absolute flex h-[44px] items-center gap-2 rounded-xl border border-indigo-200 bg-white px-3 text-[12px] font-bold text-[#0b1248] shadow-lg" style={{ left, top, width: w, rotate: `${r}deg`, animationDelay: `${i * 0.6}s` }}>
          <Icon className="size-6 shrink-0 text-violet-600" />{t}
        </div>
      ))}
    </div>
  );
}

export default function ConsultingPage() {
  const wrap = "mx-auto w-full max-w-7xl px-4 sm:px-6";
  const btn = "inline-flex items-center justify-center gap-2 rounded-xl font-bold";
  return (
    <main className={`${inter.className} bg-page-backdrop min-h-screen overflow-x-hidden pb-11`}>
      <style>{css}</style>


      <section className="relative overflow-hidden bg-gradient-to-br from-[#070b3d] via-[#140f62] to-[#2b148c] text-white">
        <Wave />
        <div className={`${wrap} pt-10 relative grid min-h-[435px]
         lg:grid-cols-[1fr_575px] xl:min-h-[490px] xl:grid-cols-[1fr_690px]`}>
          <div className="relative z-10 pt-6 xl:pt-10">
            {/* <p className="inline-flex items-center gap-2.5 rounded-full bg-indigo-700/60 px-3.5 py-1.5 text-xs font-bold xl:text-sm"><Briefcase className="size-4" />Use Case – Consulting</p> */}
            <h1 className="mt-4 text-[30px] font-extrabold leading-[1.18] tracking-tight sm:text-[33px] xl:text-[44px]">AI for Consulting<br />Lead Generation,<br />Client Engagement<br />&amp; <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Business Growth</span></h1>
            <p className="mt-3 max-w-[400px] text-sm leading-[22px] text-indigo-50 xl:max-w-[500px] xl:text-base xl:leading-7">Automate prospect research, outreach, client follow-ups and meeting scheduling — and build a consistent consulting pipeline with AI.</p>
            <div className="mt-4 flex flex-wrap gap-5 text-sm xl:mt-6">
              <Link href="#" className={`${btn} h-10 w-[157px] bg-blue-600 xl:h-12 xl:w-44`}>Book a Demo <ArrowRight className="size-4" /></Link>
              <Link href="#how" className={`${btn} h-10 w-[172px] border border-white/70 xl:h-12 xl:w-52`}><Play className="size-4 text-cyan-400" />See How It Works</Link>
            </div>
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 pb-6 text-xs font-bold xl:mt-7 xl:text-sm">
              {["More Qualified Leads", "Shorter Sales Cycle", "Higher Client Conversions"].map((t) => (
                <li key={t} className="flex items-center gap-1.5"><span className="grid size-5 place-items-center rounded-full bg-violet-600"><Check className="size-3" strokeWidth={4} /></span>{t}</li>
              ))}
            </ul>
          </div>
          <div className="pt-[21px] max-sm:h-[232px] xl:pt-6"><Diagram /></div>
        </div>
      </section>

      <section className={`${wrap} pt-5 text-center xl:pt-8`}>
        <p className="inline-block rounded-full bg-[var(--bg-lavender-pill)] px-4 py-1 text-xs font-bold text-violet-700 xl:text-sm">A Complete AI Solution for Consulting Firms</p>
        <h2 className="mt-2 text-[28px] font-extrabold text-[#0b1248] xl:text-4xl">AI Agents for Your <span className="text-brand-gradient">Consulting Business</span></h2>
        <p className="mt-1 text-sm text-[#0b1248] xl:text-base">A specialized suite of AI agents to help consulting firms generate opportunities, engage clients and close more deals.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-5 xl:gap-4">
          {AGENTS.map(({ t, d, icon: Icon, bg, tile }) => (
            <article key={t} className={`${bg} shadow-brand-card flex min-h-[187px] flex-col items-center rounded-2xl px-2.5 pb-3 text-[#0b1248] xl:px-4 xl:pt-3`}>
              <span className={`${tile} grid size-[58px] place-items-center rounded-full`}><Icon className="size-9" /></span>
              <h3 className="my-1 max-w-[160px] text-sm font-extrabold leading-[18px] xl:max-w-none xl:text-base">{t}</h3>
              <p className="text-[11px] leading-[18px] xl:text-[13px] xl:leading-5">{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how" className={`${wrap} pt-5 xl:pt-9`}>
        <Heading>How It Works</Heading>
        <ol className="mt-4 grid gap-[26px] sm:grid-cols-3 lg:grid-cols-5">
          {STEPS.map(({ t, d, icon: Icon }, i) => (
            <li key={t} className="co-step relative flex min-h-[159px] flex-col items-center rounded-2xl border bg-white px-2 pb-2 pt-3 text-center text-[#0b1248]" style={{ animationDelay: `${i * 1.5}s` }}>
              <span className="absolute -top-2 left-5 grid size-8 place-items-center rounded-full bg-violet-700 text-xs font-bold text-white">0{i + 1}</span>
              <Icon className="size-9 text-violet-600" />
              <h3 className="mb-1 mt-2 text-xs font-extrabold xl:text-[15px]">{t}</h3>
              <p className="text-[11px] leading-[17px] xl:text-[13px] xl:leading-5">{d}</p>
              {i < 4 && <ArrowRight className="co-nudge absolute -right-[23px] top-[65px] hidden size-5 text-violet-700 lg:block" strokeWidth={3} />}
            </li>
          ))}
        </ol>
      </section>

      <section className={`${wrap} pt-6 xl:pt-9`}>
        <Heading>Consulting Use Cases</Heading>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 xl:gap-4">
          {CASES.map(({ t, icon: Icon }) => (
            <li key={t} className="shadow-brand-card flex min-h-[57px] items-center gap-2 rounded-xl border border-indigo-100 bg-white px-3 py-2 text-[11px] font-bold leading-[17px] text-[#0b1248] xl:text-[13px]">
              <Icon className="size-8 shrink-0 text-blue-600" />{t}
            </li>
          ))}
        </ul>
      </section>

      <section className={`${wrap} pt-8`}>
        <div className="relative grid min-h-[163px] grid-cols-2 items-center gap-y-5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0b0f4a] via-[#1b147a] to-[#5a17c9] px-4 pb-6 pt-4 text-white md:grid-cols-[230px_repeat(4,1fr)] xl:grid-cols-[320px_repeat(4,1fr)]">
          <Wave />
          <h2 className="relative col-span-2 pl-5 text-[25px] font-extrabold leading-8 md:col-span-1 xl:pl-8 xl:text-3xl">Business<br />Impact for<br /><span className="text-cyan-400">Consulting</span></h2>
          {IMPACT.map(({ v, l, icon: Icon, c }) => (
            <div key={l} className="relative flex h-full flex-col items-center justify-center border-l border-white/20 px-3 text-center">
              <Icon className={`${c} size-9`} />
              <b className="text-2xl xl:text-3xl">{v}</b>
              <span className="text-xs xl:text-sm">{l}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={`${wrap} pt-6`}>
        <div className="shadow-brand-card flex min-h-[122px] flex-col items-center justify-between gap-5 rounded-2xl border border-indigo-100 bg-white/70 p-6 text-[#0b1248] md:flex-row xl:px-10">
          <div className="flex items-center gap-6">
            <Target className="size-[68px] shrink-0 text-violet-600" strokeWidth={1.75} />
            <h2 className="border-l border-violet-300 pl-5 text-[22px] font-extrabold leading-[29px] xl:text-[28px] xl:leading-9">Grow Your Consulting<br />Business <span className="text-brand-gradient">with AI</span></h2>
          </div>
          <ul className="space-y-2.5 text-xs font-medium xl:text-sm">
            {["Build a steady pipeline of qualified leads", "Automate outreach, follow-ups and meetings", "Close more deals and grow your consulting practice"].map((t) => (
              <li key={t} className="flex items-center gap-3"><span className="grid size-[18px] place-items-center rounded-full bg-blue-600 text-white"><Check className="size-3" strokeWidth={4} /></span>{t}</li>
            ))}
          </ul>
          <Link href="#" className={`${btn} bg-brand-gradient shadow-brand-btn h-12 w-[170px] shrink-0 text-sm text-white`}>Book a Demo <ArrowRight className="size-4" /></Link>
        </div>
      </section>
    </main>
  );
}