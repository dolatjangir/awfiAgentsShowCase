import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import {
  AudioLines, ArrowRight, BookOpen, CalendarHeart, ChartNoAxesColumn, Check, ChevronDown,
  Clock3, FileText, GraduationCap, Laptop, Layers, MessageCircle, MessageSquareMore,
  Phone, Play, Sparkles, University, UserRoundPlus, UsersRound, Zap,
} from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

const NAV = ["Product", "AI Agents", "CRM", "Automation", "Use Cases", "Resources", "Pricing"];

// y positions are px inside the 575 x 350 diagram, matching the mockup
const OUTPUTS = [
  { t: "Capture Student Enquiries", icon: UsersRound, y: 11 },
  { t: "Share Courses & Fees", icon: CalendarHeart, y: 68 },
  { t: "Automate Follow-Ups", icon: Zap, y: 123 },
  { t: "Support Admissions", icon: FileText, y: 179 },
  { t: "Track Enrolments in CRM", icon: ChartNoAxesColumn, y: 238 },
];
const AGENTS = [
  { t: "AI Calling Agent", d: "Call leads, share course details, answer queries and counsel prospective students.", icon: Phone, bg: "bg-blue-50", tile: "bg-blue-100 text-blue-600" },
  { t: "AI Enquiry Agent", d: "Answer course, fee, admission and eligibility queries instantly (Chat/WhatsApp).", icon: MessageCircle, bg: "bg-green-50", tile: "bg-green-100 text-green-600" },
  { t: "AI Follow-Up Agent", d: "Automatically nurture leads with personalized updates, reminders and admission follow-ups.", icon: CalendarHeart, bg: "bg-violet-50", tile: "bg-violet-100 text-violet-700" },
  { t: "AI Admission Agent", d: "Guide students through the admission process, collect required details and documents.", icon: Layers, bg: "bg-orange-50", tile: "bg-orange-100 text-orange-500" },
  { t: "AI Genie Agent", d: "Ask about enquiries, applications, student status or documents (RAG-based) from your CRM.", icon: FileText, bg: "bg-blue-50", tile: "bg-blue-100 text-blue-600" },
];
const STEPS = [
  { t: "Capture Enquiries", d: "Get student enquiries from calls, website, WhatsApp and ads.", icon: UserRoundPlus },
  { t: "Engage & Inform", d: "Share courses, fees, eligibility and other details instantly.", icon: MessageSquareMore },
  { t: "Follow Up Automatically", d: "Nurture interested students with timely messages and calls.", icon: CalendarHeart },
  { t: "Support Admissions", d: "Collect details, documents and keep the admission process on track.", icon: FileText },
  { t: "Track & Convert", d: "Manage enquiries, applications and enrolments in CRM.", icon: ChartNoAxesColumn },
];
const CASES = [
  { t: "Universities & Colleges", icon: University },
  { t: "Schools (K-12)", icon: GraduationCap },
  { t: "EdTech Platforms", icon: Laptop },
  { t: "Coaching & Training Institutes", icon: BookOpen },
  { t: "Skill & Certification Programs", icon: UsersRound },
];
const IMPACT = [
  { v: "3x", l: "Faster Enquiry Response", icon: UsersRound, c: "text-cyan-400" },
  { v: "40%+", l: "Higher Admission Conversion", icon: GraduationCap, c: "text-violet-400" },
  { v: "70%+", l: "Reduced Manual Follow-Up Work", icon: Clock3, c: "text-violet-400" },
  { v: "100%", l: "Organized Student & Enquiry Data", icon: Layers, c: "text-blue-400" },
];

const css = `
@keyframes ed-dash { to { stroke-dashoffset: -24; } }
@keyframes ed-glow { 50% { box-shadow: 0 0 46px 12px rgba(129,140,248,.95); } }
@keyframes ed-step { 0%,20%,100% { border-color: #e0e7ff; box-shadow: var(--shadow-card); } 10% { border-color: var(--brand-purple); box-shadow: var(--shadow-card-hover); } }
@keyframes ed-nudge { 50% { transform: translateX(4px); opacity: .45; } }
@keyframes ed-twinkle { 50% { transform: scale(.6) rotate(45deg); opacity: .5; } }
.ed-dash { stroke-dasharray: 6 6; animation: ed-dash 1s linear infinite; }
.ed-glow { animation: ed-glow 2.4s ease-in-out infinite; }
.ed-step { animation: ed-step 7.5s ease-in-out infinite; }
.ed-nudge { animation: ed-nudge 1.5s ease-in-out infinite; }
.ed-twinkle { animation: ed-twinkle 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { [class*="ed-"], .aw-wave { animation: none; } .ed-dot { display: none; } }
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
    <h2 className="flex items-center justify-center gap-5 text-center text-2xl font-extrabold text-[#0b1248]">
      <span className="h-0.5 w-12 shrink-0 bg-violet-600" />{children}<span className="h-0.5 w-12 shrink-0 bg-violet-600" />
    </h2>
  );
}

function Diagram() {
  return (
    <div className="relative h-[350px] w-[575px] origin-top-left max-sm:scale-[0.57]">
      <Image src="/education/cap-books.png" alt="Graduation cap on a stack of books" width={244} height={200} priority className="absolute left-[6px] top-[147px]" />
      <svg viewBox="0 0 575 350" className="absolute inset-0" fill="none" aria-hidden>
        {OUTPUTS.map(({ y }, i) => {
          const from = 101 + i * 12;
          const d = `M292 ${from} C330 ${from} 308 ${y + 22} 349 ${y + 22}`;
          return (
            <g key={y}>
              <path d={d} stroke="#8b5cf6" strokeWidth="6" opacity=".25" />
              <path d={d} stroke="#c084fc" strokeWidth="2" className="ed-dash" />
              <circle r="3.5" fill="#fff" className="ed-dot">
                <animateMotion path={d} dur="2s" begin={`${i * 0.35}s`} repeatCount="indefinite" />
              </circle>
            </g>
          );
        })}
      </svg>
      <div className="ed-glow absolute left-[188px] top-[80px] grid h-[90px] w-[104px] place-items-center rounded-2xl border-2 border-violet-300 bg-gradient-to-br from-blue-500 to-violet-700 text-[40px] font-extrabold text-white">
        AI
        <Sparkles className="ed-twinkle absolute -right-4 -top-4 size-9 fill-white" />
      </div>
      {OUTPUTS.map(({ t, icon: Icon, y }) => (
        <div key={t} className="absolute left-[347px] flex h-11 w-[225px] items-center gap-3 rounded-2xl border border-indigo-200 bg-white px-3.5 text-xs font-bold text-[#0b1248] shadow-lg" style={{ top: y }}>
          <Icon className="size-6 shrink-0 text-violet-600" />{t}
          <span className="ml-auto grid size-[18px] shrink-0 place-items-center rounded-full bg-green-500 text-white"><Check className="size-3" strokeWidth={4} /></span>
        </div>
      ))}
    </div>
  );
}

export default function EducationPage() {
  const wrap = "mx-auto max-w-7xl px-4";
  const btn = "inline-flex items-center justify-center gap-2 rounded-xl font-bold";
  return (
    <main className={`${inter.className} bg-page-backdrop min-h-screen overflow-x-hidden pb-11`}>
      <style>{css}</style>


     
<section className="relative isolate overflow-hidden bg-gradient-to-br from-[#070b3d] via-[#140f62] to-[#2b148c] text-white">

  <Wave />

  <div className="relative mx-auto flex h-[85vh] w-full max-w-7xl items-center px-6 py-10 lg:px-8">

    <div className="grid w-full items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">

      {/* Left Content */}
      <div className="relative z-10 max-w-[560px] pt-5">

        {/* <p className="inline-flex items-center gap-3  rounded-full border border-white/15 bg-indigo-700/60 px-4 py-2 text-xs font-bold">
          <GraduationCap className="size-4" />
          Use Case – Education
        </p> */}

        <h1 className="mt-5 text-[clamp(2rem,3.0vw,3.0rem)] font-bold leading-[1.13] tracking-tight">
          AI for Education
          <br />
          Admissions, Enquiries
          <br />
          and{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
            Student Engagement
          </span>
        </h1>

        <p className="mt-5 max-w-[490px] text-base leading-7 text-indigo-50">
          Automate student enquiries, admissions, follow-ups and support —
          and grow enrolments for your institution with AI.
        </p>

        {/* CTA Buttons */}
        <div className="mt-7 flex flex-wrap items-center gap-4 text-sm">
          <Link
            href="#"
            className={`${btn} flex h-12 items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 transition hover:bg-blue-500`}
          >
            Book a Demo
            <ArrowRight className="size-4" />
          </Link>

          <Link
            href="#how"
            className={`${btn} flex h-12 items-center justify-center gap-3 rounded-xl border border-white/70 px-6 transition hover:bg-white/10`}
          >
            <Play className="size-4" />
            See How It Works
          </Link>
        </div>

        {/* Benefits */}
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs font-bold text-indigo-50 sm:text-sm">
          {["Higher Enrolments", "24/7 Student Support", "Lower Operational Cost"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-violet-500">
                <Check className="size-3" strokeWidth={4} />
              </span>
              {t}
            </li>
          ))}
        </ul>

      </div>

      {/* Right Diagram */}
      <div className="flex min-w-0 items-center justify-center lg:justify-end">
        <div className="w-full max-w-[640px]">
          <Diagram />
        </div>
      </div>

    </div>
  </div>
</section>


      <section className={`${wrap} pt-5 text-center lg:px-[25px]`}>
        <p className="inline-block rounded-full bg-[var(--bg-lavender-pill)] px-4 py-1 text-xs font-bold text-violet-700">A Complete AI Solution for Educational Institutions</p>
        <h2 className="mt-2 text-[28px] font-extrabold text-[#0b1248]">AI Agents for the <span className="text-brand-gradient">Education Industry</span></h2>
        <p className="text-sm text-[#0b1248]">A team of specialized AI agents to attract, engage, convert and support students at every stage.</p>
        <div className="mt-3.5 grid gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
          {AGENTS.map(({ t, d, icon: Icon, bg, tile }) => (
            <article key={t} className={`${bg} shadow-brand-card flex min-h-[171px] flex-col items-center rounded-2xl px-2 pb-2 text-[#0b1248]`}>
              <span className={`${tile} grid size-[60px] place-items-center rounded-full`}><Icon className="size-9" /></span>
              <h3 className="my-1 text-[13px] font-extrabold">{t}</h3>
              <p className="text-[11px] leading-[18px]">{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how" className={`${wrap} pt-7 lg:px-[22px]`}>
        <Heading>How It Works</Heading>
        <ol className="mt-4 grid gap-[26px] sm:grid-cols-3 lg:grid-cols-5">
          {STEPS.map(({ t, d, icon: Icon }, i) => (
            <li key={t} className="ed-step relative flex min-h-[143px] flex-col items-center rounded-2xl border bg-white px-1.5 pt-3 text-center text-[#0b1248]" style={{ animationDelay: `${i * 1.5}s` }}>
              <span className="absolute -top-2 left-6 grid size-8 place-items-center rounded-full bg-violet-700 text-xs font-bold text-white">0{i + 1}</span>
              <Icon className="size-9 text-violet-600" />
              <h3 className="mb-1 mt-2 text-xs font-extrabold">{t}</h3>
              <p className="text-[11px] leading-[18px]">{d}</p>
              {i < 4 && <ArrowRight className="ed-nudge absolute -right-[23px] top-[62px] hidden size-5 text-violet-700 lg:block" strokeWidth={3} />}
            </li>
          ))}
        </ol>
      </section>

      <section className={`${wrap} pt-8 lg:px-[21px]`}>
        <Heading>Use Cases in Education</Heading>
        <ul className="mt-3 grid gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
          {CASES.map(({ t, icon: Icon }) => (
            <li key={t} className="shadow-brand-card flex h-[71px] items-center gap-3 rounded-xl border border-indigo-100 bg-white px-4 text-xs font-bold text-[#0b1248]">
              <Icon className="size-10 shrink-0 text-blue-600" />{t}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-[1024px] px-3 pt-[34px]">
        <div className="relative grid min-h-[172px] grid-cols-2 items-center gap-y-5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0b0f4a] via-[#1b147a] to-[#5a17c9] px-4 pb-8 pt-4 text-white md:grid-cols-[230px_repeat(4,1fr)]">
          <Wave />
          <h2 className="relative col-span-2 pl-6 text-[26px] font-extrabold leading-8 md:col-span-1">Business<br />Impact for<br /><span className="text-cyan-400">Education</span></h2>
          {IMPACT.map(({ v, l, icon: Icon, c }) => (
            <div key={l} className="relative flex h-full flex-col items-center justify-center border-l border-white/20 px-4 text-center">
              <Icon className={`${c} size-9`} />
              <b className="text-2xl">{v}</b>
              <span className="text-xs">{l}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1024px] px-3 pt-7">
        <div className="shadow-brand-card flex min-h-[129px] flex-col items-center justify-between gap-5 rounded-2xl border border-indigo-100 bg-white/70 p-6 text-[#0b1248] md:flex-row">
          <div className="flex items-center gap-6">
            <GraduationCap className="size-20 text-violet-600" strokeWidth={1.5} />
            <h2 className="border-l border-violet-300 pl-5 text-2xl font-extrabold leading-9">Grow Your Enrolments<br />with AI for <span className="text-brand-gradient">Education</span></h2>
          </div>
          <ul className="space-y-2.5 text-xs font-medium">
            {["Attract more student enquiries", "Automate counselling and follow-ups", "Increase admissions and operational efficiency"].map((t) => (
              <li key={t} className="flex items-center gap-3"><span className="grid size-[18px] place-items-center rounded-full bg-blue-600 text-white"><Check className="size-3" strokeWidth={4} /></span>{t}</li>
            ))}
          </ul>
          <Link href="#" className={`${btn} bg-brand-gradient shadow-brand-btn h-12 w-[167px] shrink-0 text-sm text-white`}>Book a Demo <ArrowRight className="size-4" /></Link>
        </div>
      </section>
    </main>
  );
}