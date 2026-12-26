import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import {
  AudioLines, ArrowRight, Bell, CalendarDays, ChartNoAxesColumn, Check, ChevronDown,
  Database, FileText, FlaskConical, Flower2, HandHeart, HeartPulse, Hospital, Layers,
  MessageCircle, Phone, Play, SquarePlus, Stethoscope, UserRound, UserRoundPlus, UsersRound, Zap,
} from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

const NAV = ["Product", "AI Agents", "CRM", "Automation", "Use Cases", "Resources", "Pricing"];

function Tooth({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M12 5C9 2 4 3 4 8c0 3 2 5 2 8s1 5 2.5 5S10 15 12 15s2 6 3.5 6S18 19 18 16s2-5 2-8c0-5-5-6-8-3Z" />
    </svg>
  );
}

// y positions are px inside the 575 x 350 diagram, matching the mockup
const OUTPUTS = [
  { t: "Capture Patient Enquiries", icon: CalendarDays, y: 10 },
  { t: "Book Appointments", sub: "(OPD / Consultation)", icon: CalendarDays, y: 64 },
  { t: "Send Reminders & Follow-Ups", icon: Bell, y: 122 },
  { t: "Share Test & Treatment Info", icon: UsersRound, y: 174 },
  { t: "Keep Patient Data in CRM", icon: Database, y: 227 },
];
const AGENTS = [
  { t: "AI Calling Agent", d: "Call patients, confirm appointments, share reports and do follow-ups.", icon: Phone, bg: "bg-blue-50", tile: "bg-blue-100 text-blue-600" },
  { t: "AI Patient Enquiry Agent", d: "Answer common patient queries like doctor availability, fees, services and timings.", icon: MessageCircle, bg: "bg-green-50", tile: "bg-green-100 text-green-600" },
  { t: "AI Appointment Agent", d: "Book, reschedule or cancel appointments and reduce front-desk workload.", icon: CalendarDays, bg: "bg-violet-50", tile: "bg-violet-100 text-violet-700" },
  { t: "AI Follow-Up Agent", d: "Send reminders for appointments, tests, medications, and post-treatment care.", icon: HeartPulse, bg: "bg-orange-50", tile: "bg-orange-100 text-orange-500" },
  { t: "AI Genie Agent", d: "Ask about patient interactions, appointment history, reports or treatment information (from your CRM & documents).", icon: FileText, bg: "bg-blue-50", tile: "bg-blue-100 text-blue-600" },
];
const STEPS = [
  { t: "Capture & Qualify", d: "Get patient enquiries from calls, website, WhatsApp and ads.", icon: UserRoundPlus },
  { t: "Book Appointments", d: "Share doctor availability and schedule consultations instantly.", icon: CalendarDays },
  { t: "Engage & Follow-Up", d: "Send timely reminders, pre-visit instructions and post-visit care.", icon: Bell },
  { t: "Update & Track", d: "Keep all patient interactions, appointments and notes in CRM.", icon: FileText },
  { t: "Improve Care & Growth", d: "Ensure better patient experience, higher repeat visits and growth.", icon: ChartNoAxesColumn },
];
const CASES = [
  { t: "Hospitals (Multi-Specialty)", icon: Hospital },
  { t: "Clinics & Polyclinics", icon: Stethoscope },
  { t: "Dental Clinics", icon: Tooth },
  { t: "Wellness & Aesthetic Clinics", icon: Flower2 },
  { t: "Diagnostic Labs", icon: FlaskConical },
  { t: "Telehealth Platforms", icon: UserRound },
];
const IMPACT = [
  { v: "3x", l: "More Appointments", icon: CalendarDays, c: "text-cyan-400" },
  { v: "40%+", l: "Higher Patient Engagement", icon: UsersRound, c: "text-violet-400" },
  { v: "60%+", l: "Less Front-Desk Work", icon: Zap, c: "text-cyan-400" },
  { v: "100%", l: "Organized Patient & Enquiry Data", icon: Layers, c: "text-violet-200" },
];

const css = `
@keyframes hc-dash { to { stroke-dashoffset: -24; } }
@keyframes hc-glow { 50% { box-shadow: 0 0 46px 12px rgba(129,140,248,.95); } }
@keyframes hc-step { 0%,20%,100% { border-color: #e0e7ff; box-shadow: var(--shadow-card); } 10% { border-color: var(--brand-purple); box-shadow: var(--shadow-card-hover); } }
@keyframes hc-nudge { 50% { transform: translateX(4px); opacity: .45; } }
@keyframes hc-beat { 0%,30%,100% { transform: scale(1); } 15% { transform: scale(1.14); } }
.hc-dash { stroke-dasharray: 6 6; animation: hc-dash 1s linear infinite; }
.hc-glow { animation: hc-glow 2.4s ease-in-out infinite; }
.hc-step { animation: hc-step 7.5s ease-in-out infinite; }
.hc-nudge { animation: hc-nudge 1.5s ease-in-out infinite; }
.hc-beat { animation: hc-beat 1.6s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { [class*="hc-"], .aw-wave { animation: none; } .hc-dot { display: none; } }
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
      <Image src="/healthcare/hospital.png" alt="Hospital building" width={300} height={196} priority className="absolute -left-[10px] top-[147px]" />
      <svg viewBox="0 0 575 350" className="absolute inset-0" fill="none" aria-hidden>
        {OUTPUTS.map(({ y }, i) => {
          const from = 82 + i * 13;
          const d = `M302 ${from} C338 ${from} 314 ${y + 22} 351 ${y + 22}`;
          return (
            <g key={y}>
              <path d={d} stroke="#8b5cf6" strokeWidth="6" opacity=".25" />
              <path d={d} stroke="#c084fc" strokeWidth="2" className="hc-dash" />
              <circle r="3.5" fill="#fff" className="hc-dot">
                <animateMotion path={d} dur="2s" begin={`${i * 0.35}s`} repeatCount="indefinite" />
              </circle>
            </g>
          );
        })}
      </svg>
      <div className="hc-glow absolute left-[206px] top-[60px] grid size-24 place-items-center rounded-2xl border-2 border-violet-300 bg-gradient-to-br from-blue-600 to-violet-800 text-white">
        <HeartPulse className="hc-beat size-16" strokeWidth={1.8} />
      </div>
      {OUTPUTS.map(({ t, sub, icon: Icon, y }) => (
        <div key={t} className="absolute left-[349px] flex h-11 w-[225px] items-center gap-2.5 rounded-2xl border border-indigo-200 bg-white px-3 text-[11px] font-bold leading-4 text-[#0b1248] shadow-lg" style={{ top: y }}>
          <Icon className="size-6 shrink-0 text-blue-600" />
          <span>{t}{sub && <span className="block font-semibold">{sub}</span>}</span>
          <span className="ml-auto grid size-[18px] shrink-0 place-items-center rounded-full bg-green-500 text-white"><Check className="size-3" strokeWidth={4} /></span>
        </div>
      ))}
    </div>
  );
}

export default function HealthcarePage() {
  const wrap = "mx-auto max-w-7xl px-4";
  const btn = "inline-flex items-center justify-center gap-2 rounded-xl font-bold";
  return (
    <main className={`${inter.className} bg-page-backdrop min-h-screen overflow-x-hidden pb-[53px]`}>
      <style>{css}</style>


   
<section className="relative isolate overflow-hidden bg-gradient-to-br from-[#070b3d] via-[#140f62] to-[#2b148c] text-white">

  <Wave />

  <div className="relative mx-auto flex h-[85vh] w-full max-w-7xl items-center px-6 py-12 lg:px-8">

    <div className="grid w-full items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">

      {/* Left Content */}
      <div className="relative z-10 w-full max-w-[560px]">

       

        <h1 className="mt-8 text-[clamp(2rem,3.0vw,3.0rem)] font-bold leading-[1.13] tracking-tight">
          AI for Healthcare
          <br />
          Patient Engagement,
          <br />
          <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
            Appointments &amp; Growth
          </span>
        </h1>

        <p className="mt-5 max-w-[490px] text-base leading-7 text-indigo-50">
          Automate patient enquiries, appointment scheduling, follow-ups
          and care communication — and deliver a better healthcare
          experience with AI.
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
          {[
            "More Appointments",
            "Better Patient Engagement",
            "Lower Operational Cost",
          ].map((t) => (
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
      <div className="flex min-w-0 items-center justify-center lg:justify-end">
        <div className="w-full max-w-[640px]">
          <Diagram />
        </div>
      </div>

    </div>
  </div>
</section>


      <section className={`${wrap} pt-[18px] text-center lg:px-6`}>
        <p className="inline-block rounded-full bg-[var(--bg-lavender-pill)] px-3.5 py-1 text-xs font-bold text-violet-700">A Complete AI Solution for Healthcare Providers</p>
        <h2 className="mt-2 text-[28px] font-extrabold text-[#0b1248]">AI Agents for Your <span className="text-brand-gradient">Healthcare Operations</span></h2>
        <p className="text-sm text-[#0b1248]">A specialized set of AI agents to engage patients, manage appointments and improve care experience.</p>
        <div className="mt-3.5 grid gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {AGENTS.map(({ t, d, icon: Icon, bg, tile }) => (
            <article key={t} className={`${bg} shadow-brand-card flex min-h-[194px] flex-col items-center rounded-2xl px-2 pb-2 text-[#0b1248]`}>
              <span className={`${tile} grid size-[58px] place-items-center rounded-full`}><Icon className="size-9" /></span>
              <h3 className="my-1 max-w-[150px] text-sm font-extrabold leading-[21px]">{t}</h3>
              <p className="text-[11px] leading-[18px]">{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how" className={`${wrap} pt-5 lg:px-6`}>
        <Heading>How It Works</Heading>
        <ol className="mt-4 grid gap-[26px] sm:grid-cols-3 lg:grid-cols-5">
          {STEPS.map(({ t, d, icon: Icon }, i) => (
            <li key={t} className="hc-step relative flex min-h-[141px] flex-col items-center rounded-2xl border bg-white px-1 pt-3 text-center text-[#0b1248]" style={{ animationDelay: `${i * 1.5}s` }}>
              <span className="absolute -top-2 left-6 grid size-8 place-items-center rounded-full bg-violet-700 text-xs font-bold text-white">0{i + 1}</span>
              <Icon className="size-9 text-violet-600" />
              <h3 className="mb-1 mt-2 text-xs font-extrabold">{t}</h3>
              <p className="text-[11px] leading-4">{d}</p>
              {i < 4 && <ArrowRight className="hc-nudge absolute -right-[23px] top-[62px] hidden size-5 text-violet-700 lg:block" strokeWidth={3} />}
            </li>
          ))}
        </ol>
      </section>

      <section className={`${wrap} pt-6 lg:px-[21px]`}>
        <Heading>Use Cases in Healthcare</Heading>
        <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CASES.map(({ t, icon: Icon }) => (
            <li key={t} className="shadow-brand-card flex h-[65px] items-center gap-2 rounded-xl border border-indigo-100 bg-white px-3 text-[11px] font-bold leading-[18px] text-[#0b1248]">
              <Icon className="size-9 shrink-0 text-blue-600" />{t}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-[1024px] px-3.5 pt-[34px]">
        <div className="relative grid min-h-[167px] grid-cols-2 items-center gap-y-5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0b0f4a] via-[#1b147a] to-[#5a17c9] px-4 pb-7 pt-4 text-white md:grid-cols-[230px_repeat(4,1fr)]">
          <Wave />
          <h2 className="relative col-span-2 pl-6 text-[25px] font-extrabold leading-8 md:col-span-1">Business<br />Impact for<br /><span className="text-cyan-400">Healthcare</span></h2>
          {IMPACT.map(({ v, l, icon: Icon, c }) => (
            <div key={l} className="relative flex h-full flex-col items-center justify-center border-l border-white/20 px-4 text-center">
              <Icon className={`${c} size-9`} />
              <b className="text-2xl">{v}</b>
              <span className="text-xs">{l}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1024px] px-3.5 pt-7">
        <div className="shadow-brand-card flex min-h-[124px] flex-col items-center justify-between gap-5 rounded-2xl border border-indigo-100 bg-white/70 p-6 text-[#0b1248] md:flex-row">
          <div className="flex items-center gap-5">
            <HandHeart className="size-[76px] shrink-0 text-violet-600" strokeWidth={1.5} />
            <h2 className="border-l border-violet-300 pl-4 text-[21px] font-extrabold leading-[29px]">Enhance Patient Experience<br />&amp; Grow Your Healthcare Business<br /><span className="text-brand-gradient">with AI</span></h2>
          </div>
          <ul className="space-y-2.5 text-[11px] font-medium">
            {["Automate enquiries and appointments", "Keep patients engaged with timely follow-ups", "Improve care, efficiency and patient loyalty."].map((t) => (
              <li key={t} className="flex items-center gap-2"><span className="grid size-[18px] place-items-center rounded-full bg-blue-600 text-white"><Check className="size-3" strokeWidth={4} /></span>{t}</li>
            ))}
          </ul>
          <Link href="#" className={`${btn} bg-brand-gradient shadow-brand-btn h-11 w-[160px] shrink-0 text-sm text-white`}>Book a Demo <ArrowRight className="size-4" /></Link>
        </div>
      </section>
    </main>
  );
}