"use client";

import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import {
  ArrowRight, Building2, CalendarCheck, Check, ChevronDown, ChevronsRight, Clock, Database, Flame, House,
  Layers, LucideIcon, Menu, Play, RefreshCw, Snowflake, Sparkles, Tag, Target, TrendingUp, Users, X,
} from "lucide-react";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

const css = `
.rv{opacity:0;translate:0 24px;transition:opacity .7s var(--d,0s),translate .7s var(--d,0s)}
.rv.on{opacity:1;translate:none}
@keyframes lq-float{50%{translate:0 -7px}}
@keyframes lq-dash{to{stroke-dashoffset:-24}}
@keyframes lq-nudge{50%{translate:5px 0}}
@keyframes lq-ping{from{scale:.85;opacity:.8}to{scale:1.35;opacity:0}}
@keyframes lq-fill{from{scale:0 1}}
.float{animation:lq-float 4s var(--d,0s) ease-in-out infinite}
.dash{stroke-dasharray:6 6;animation:lq-dash 1s linear infinite}
.nudge{animation:lq-nudge 1.2s ease-in-out infinite}
.ping{animation:lq-ping 2.4s ease-out infinite}
.fill{transform-origin:left;animation:lq-fill 2.4s linear}
@media (prefers-reduced-motion:reduce){.lq *{animation:none!important;transition:none!important}.rv{opacity:1;translate:none}}
`;

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const wrap = "relative mx-auto max-w-[1180px] px-4 sm:px-6";
const blue = "bg-linear-to-r from-[#0a6cff] to-[#2b16d9] text-white shadow-[0_12px_26px_-10px_rgba(43,22,217,.7)]";
const soft = "shadow-[0_12px_32px_-14px_rgba(55,48,163,.28)]";

/** Fades content in the first time it scrolls into view. */
function Reveal({ children, className = "", d = 0 }: { children: ReactNode; className?: string; d?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.15 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`rv ${on ? "on" : ""} ${className}`} style={delay(d)}>{children}</div>;
}

function Underline({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block bg-linear-to-r from-[#2b16d9] to-[#7c2cf0] bg-clip-text text-transparent">
      {children}
      <svg aria-hidden viewBox="0 0 100 8" preserveAspectRatio="none" className="absolute -bottom-2 left-[8%] h-2 w-[84%]"><path d="M1 6Q45 0 99 3" fill="none" stroke="#5b21e6" strokeWidth="2.5" strokeLinecap="round" /></svg>
    </span>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const nav = ["Product", "AI Agents", "CRM", "Automation", "Solutions", "Resources", "Pricing"];
  return (
    <header className={`${wrap} z-30 flex items-center justify-between gap-3 py-3`}>
      <Link href="/" className="flex items-center gap-2">
        <svg viewBox="0 0 62 58" className="h-9" stroke="#0a5cf0" strokeWidth="6" strokeLinecap="round"><path d="M3 27v10M13 18v26M24 24v16M35 3v52M46 14v30M58 22v14" /></svg>
        <span className="leading-tight"><b className="block text-xl font-extrabold">AWFI</b><span className="whitespace-nowrap text-xs font-bold">AI WorksForce</span></span>
      </Link>
      <nav aria-label="Main" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-4 bg-white p-5 shadow-xl lg:static lg:flex lg:flex-row lg:gap-5 lg:bg-transparent lg:p-0 lg:shadow-none`}>
        {nav.map((n) => (
          <Link key={n} href={`/${n.toLowerCase().replace(" ", "-")}`} className="flex items-center gap-1 whitespace-nowrap text-sm font-semibold hover:text-blue-600">{n}{n !== "CRM" && n !== "Pricing" && <ChevronDown className="size-4" />}</Link>
        ))}
      </nav>
      <div className="flex items-center gap-3 text-sm font-bold">
        <Link href="/book-demo" className="hidden whitespace-nowrap rounded-lg border border-[#0b1050] bg-white px-4 py-2 md:block">Book a Demo</Link>
        <Link href="/get-started" className={`${blue} flex items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2`}>Get Started <ArrowRight className="size-4" /></Link>
        <button type="button" className="lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}

const temps = [
  { name: "Hot Leads", note: "High intent, ready to convert", Icon: Flame, card: "from-pink-50 to-pink-100 border-pink-200", dot: "bg-rose-500", pos: "sm:left-[290px] sm:top-[4px]" },
  { name: "Warm Leads", note: "Interested, needs nurture", Icon: Flame, card: "from-orange-50 to-amber-100/70 border-amber-200", dot: "bg-orange-400", pos: "sm:left-[296px] sm:top-[76px]" },
  { name: "Cold Leads", note: "Low intent, keep in follow-up", Icon: Snowflake, card: "from-sky-50 to-blue-100 border-blue-200", dot: "bg-sky-500", pos: "sm:left-[296px] sm:top-[146px]" },
];

function Hero() {
  return (
    <section className={`${wrap} flex flex-col items-center gap-10 pb-20 pt-4 lg:flex-row lg:justify-between lg:gap-2`}>
      <Reveal className="w-full lg:w-auto">
        <p className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-bold"><Target className="size-5 text-[#3b1fd6]" />AI Lead Qualification Agent</p>
        <h1 className="mt-4 text-[clamp(1.9rem,7vw,2.75rem)] font-extrabold leading-[1.12] tracking-tight">
          Automatically Qualify,<br />Score & Prioritize <Underline>Your Leads</Underline>
        </h1>
        <p className="mt-5 max-w-lg text-base leading-7">Understand lead intent, analyze conversations, assign Cold, Warm or Hot status, and manage follow-ups — all with AI.</p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm font-bold">
          <Link href="/book-demo" className={`${blue} flex h-11 items-center gap-3 rounded-xl px-5`}><CalendarCheck className="size-5" />Book a Live Demo<ArrowRight className="nudge size-4" /></Link>
          <Link href="#how-it-works" className="flex h-11 items-center gap-3 rounded-xl border border-[#0b1050] bg-white px-5"><Play className="size-4" strokeWidth={3} />See How It Works</Link>
        </div>
      </Reveal>

      <div className="relative flex w-full flex-col items-center gap-3 sm:block sm:h-[220px] sm:w-[488px] sm:shrink-0 xl:[zoom:1.12]">
        <span aria-hidden className="absolute left-[68px] top-[-8px] hidden size-[230px] rounded-full border-[24px] border-indigo-200/30 bg-indigo-200/30 sm:block" />
        <svg aria-hidden className="absolute inset-0 hidden sm:block" width="488" height="220" fill="none" strokeWidth="2">
          {[["M238 84H258Q272 84 272 70V44Q272 30 290 30", "#c060d0"], ["M238 106Q265 106 265 103T296 101", "#e59a45"], ["M238 122H258Q272 122 272 136V158Q272 172 296 172", "#3b82f6"]].map(([p, c]) => <path key={c} d={p} stroke={c} className="dash" />)}
        </svg>
        <div className={`float ${soft} rounded-xl bg-white px-4 py-3 text-center text-xs font-bold sm:absolute sm:left-0 sm:top-[70px] sm:w-[92px] sm:px-1`}><Users className="mx-auto mb-1 size-6 text-blue-700" />New Leads</div>
        <ChevronsRight className="nudge size-7 rotate-90 text-indigo-600 sm:absolute sm:left-[93px] sm:top-[89px] sm:rotate-0" />
        <div className="relative size-[120px] sm:absolute sm:left-[121px] sm:top-[46px]">
          <span aria-hidden className="ping absolute inset-0 rounded-3xl border-4 border-indigo-400" />
          <div className="relative flex size-full flex-col items-center justify-center rounded-3xl border-4 border-white/70 bg-linear-to-br from-[#4f3df5] to-[#150a80] text-center text-sm font-bold leading-4 text-white shadow-[0_18px_40px_-8px_rgba(43,22,217,.7)]">
            <Sparkles className="size-5 animate-pulse" /><b className="my-1 text-3xl">AI</b>Lead<br />Qualification
          </div>
        </div>
        {temps.map((t, i) => (
          <div key={t.name} className={`float flex w-full max-w-[260px] items-center gap-3 rounded-xl border bg-linear-to-r px-3 py-2 sm:absolute sm:w-[192px] sm:pr-1 sm:gap-2 sm:px-2 ${soft} ${t.card} ${t.pos}`} style={delay(i * 0.6)}>
            <span className={`grid size-8 shrink-0 place-items-center rounded-full text-white ${t.dot}`}><t.Icon className="size-5" /></span>
            <div><h3 className="text-[13px] font-extrabold">{t.name}</h3><p className="whitespace-nowrap text-[10px]">{t.note}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}

const steps: [string, string, LucideIcon, string, string][] = [
  ["Collect Leads", "Get leads from forms, campaigns, social media or your database.", Database, "bg-[#e8f1ff] border-blue-200", "text-blue-600"],
  ["Analyze with AI", "Understand lead intent, requirements and engagement.", Sparkles, "bg-[#efe9ff] border-violet-200", "text-violet-600"],
  ["Qualify & Score", "Automatically assign Cold, Warm or Hot with a lead score.", Tag, "bg-[#fff5e6] border-amber-200", "text-amber-500"],
  ["Follow-up & Convert", "Track, schedule and automate follow-ups to move leads towards sales.", CalendarCheck, "bg-[#e6faee] border-green-200", "text-green-600"],
];

function Process() {
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (hover) return;
    const t = setInterval(() => setActive((a) => (a + 1) % steps.length), 2400);
    return () => clearInterval(t);
  }, [hover]);

  return (
    <section id="how-it-works" className="bg-linear-to-b from-[#f6f7ff] to-white py-6">
      <div className={wrap}>
        <Reveal>
          <p className="inline-block rounded-full bg-indigo-100 px-4 py-1 text-sm font-bold text-[#2b16b0]">How It Works</p>
          <h2 className="mt-3 text-[clamp(1.75rem,5vw,2.5rem)] font-extrabold tracking-tight">The Lead Qualification Process</h2>
          <p className="mt-1 text-lg">From raw leads to sales-ready opportunities — powered by AI.</p>
        </Reveal>
        <ol className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-14" onMouseLeave={() => setHover(false)}>
          {steps.map(([title, text, Icon, bg, color], i) => (
            <li key={title} className="relative" onMouseEnter={() => { setHover(true); setActive(i); }}>
              <Reveal d={i * 0.2} className="h-full">
                <div className={`relative h-full overflow-hidden rounded-3xl border px-4 py-5 text-center transition duration-500 ${bg} ${active === i ? "-translate-y-3 scale-[1.04] shadow-[0_24px_44px_-16px_rgba(55,48,163,.45)]" : soft}`}>
                  <Icon className={`mx-auto size-11 transition duration-500 ${color} ${active === i ? "rotate-6 scale-125" : ""}`} strokeWidth={2.2} />
                  <h3 className="mt-3 text-[17px] font-extrabold">{title}</h3>
                  <p className="mt-2 text-sm leading-6">{text}</p>
                  {active === i && <span aria-hidden className={`fill absolute inset-x-0 bottom-0 h-1.5 bg-current ${color}`} />}
                </div>
              </Reveal>
              {i < 3 && <span aria-hidden className={`absolute -right-[47px] top-1/2 z-10 hidden size-10 place-items-center rounded-full border border-indigo-100 transition lg:grid ${active === i ? blue : `bg-white text-blue-700 ${soft}`}`}><ArrowRight className="nudge size-5" strokeWidth={3} /></span>}
            </li>
          ))}
        </ol>
        <div className="relative flex justify-center pt-7">
          {["left-[11.5%] right-1/2 rounded-bl-3xl border-l-2", "left-1/2 right-[11.5%] rounded-br-3xl border-r-2"].map((c) => (
            <span key={c} aria-hidden className={`absolute top-2 hidden h-10 border-b-2 border-dashed border-indigo-400 lg:block ${c}`}>
              <ChevronDown className={`absolute -top-2.5 size-5 rotate-180 text-indigo-600 ${c.includes("border-l") ? "-left-[11px]" : "-right-[11px]"}`} />
            </span>
          ))}
          <p className={`relative flex items-center gap-3 rounded-2xl border border-indigo-200 bg-[#efecff] px-6 py-2.5 text-center text-base font-extrabold text-[#2b16b0] ${soft}`}><RefreshCw className="size-5 shrink-0 animate-spin [animation-duration:4s]" />A Continuous Lead Conversion Cycle</p>
        </div>
      </div>
    </section>
  );
}

const capabilities: [string, string, LucideIcon, string][] = [
  ["AI Lead Analysis", "Understand lead formt, interest level and buying signals.", TrendingUp, "text-blue-600"],
  ["Automatic Qualification", "Categorize leads as Hot, Warm or Cold with AI.", Tag, "text-violet-600"],
  ["Follow-up Management", "Create, track and automate timely follow-ups.", CalendarCheck, "text-blue-600"],
  ["CRM Integration", "Sync qualified leads to your CRM (External Leads).", Layers, "text-violet-600"],
];
const impact: [string, string, LucideIcon][] = [["3x", "Faster Lead Qualification", TrendingUp], ["50%+", "Higher Conversion Rate", Target], ["70%", "Less Follow-up Time", Clock]];
const cases: [string, string, LucideIcon, string, string][] = [
  ["Real Estate", "Qualify property buyers, investors and genuine inquiries automatically.", House, "bg-[#e9f2ff] border-blue-100", "text-blue-600"],
  ["Recruitment", "Screen and prioritize candidates based on job fit and intent.", Users, "bg-[#efeaff] border-violet-100", "text-violet-600"],
  ["B2B Services", "Identify high-intent business leads and move them quickly to sales.", Building2, "bg-[#e8f9ee] border-green-100", "text-green-600"],
];
const h2 = "text-center text-[clamp(1.6rem,4.5vw,2.25rem)] font-extrabold";

function Details() {
  return (
    <div className="bg-[radial-gradient(ellipse_at_80%_10%,#eceaff,transparent_55%),linear-gradient(#fbfbff,#f6f7ff)] py-10">
      <div className={wrap}>
        <h2 className={h2}>Key <Underline>Capabilities</Underline></h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map(([title, text, Icon, c], i) => (
            <li key={title}><Reveal d={i * 0.12} className="h-full">
              <div className={`h-full rounded-2xl border border-indigo-50 bg-white p-5 transition hover:-translate-y-1.5 ${soft}`}>
                <Icon className={`size-10 ${c}`} strokeWidth={2.4} />
                <h3 className="mt-3 text-base font-extrabold">{title}</h3>
                <p className="mt-1 text-sm leading-6">{text}</p>
              </div>
            </Reveal></li>
          ))}
        </ul>

        <Reveal className="mt-8">
          <div className={`grid items-center gap-6 rounded-3xl border border-indigo-200 bg-linear-to-r from-[#e4e2ff] via-[#ecebff] to-[#e2e4ff] p-6 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1fr] ${soft}`}>
            <h2 className="text-2xl font-extrabold">Business Impact<br />with AWFI</h2>
            {impact.map(([value, label, Icon]) => (
              <div key={label} className="flex items-center gap-3 border-indigo-200 lg:border-l lg:pl-5">
                <span className="grid size-13 shrink-0 place-items-center rounded-full bg-indigo-100 text-violet-600"><Icon className="size-7" strokeWidth={2.4} /></span>
                <p className="text-[13px]"><b className="block text-3xl font-extrabold">{value}</b>{label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <h2 className={`${h2} mt-10`}><span className="relative">Use Cases<span aria-hidden className="absolute -bottom-2 left-1/4 h-1 w-3/4 -rotate-1 rounded-full bg-violet-700" /></span></h2>
        <ul className="mt-9 grid gap-5 md:grid-cols-3">
          {cases.map(([title, text, Icon, bg, c], i) => (
            <li key={title}><Reveal d={i * 0.15} className="h-full">
              <div className={`flex h-full gap-4 rounded-2xl border p-5 transition hover:-translate-y-1.5 ${bg} ${soft}`}>
                <Icon className={`size-10 shrink-0 ${c}`} strokeWidth={2.2} />
                <div><h3 className="text-base font-extrabold">{title}</h3><p className="mt-1 text-sm leading-6">{text}</p></div>
              </div>
            </Reveal></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CallToAction() {
  return (
    <section className={`${wrap} pb-12 pt-4`}>
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#0a0f5c] via-[#1a1384] to-[#2c10a8] px-6 py-8 text-white sm:px-10">
          <svg aria-hidden viewBox="0 0 1000 80" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-12 w-full"><path d="M0 45C170 0 300 80 520 50S830 10 1000 40V80H0Z" fill="#3b3bf0" fillOpacity=".45" /></svg>
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="text-[clamp(1.5rem,4vw,1.9rem)] font-extrabold leading-tight">Turn More Leads into<br /><span className="text-[#19c8ff]">Real Opportunities</span> with AI</h2>
            <ul className="space-y-2 text-[15px] lg:border-l lg:border-white/25 lg:pl-8">
              {["AI-powered lead qualification", "Smart follow-ups & lead management", "Seamless CRM integration"].map((t) => (
                <li key={t} className="flex items-center gap-3"><Check className="size-5 shrink-0 rounded-full bg-blue-500 p-1" strokeWidth={4} />{t}</li>
              ))}
            </ul>
            <Link href="/book-demo" className="flex w-fit items-center gap-3 whitespace-nowrap rounded-xl bg-white px-6 py-3 font-extrabold text-[#0b1050] transition hover:scale-105">Book a Live Demo<ArrowRight className="nudge size-5 text-blue-600" /></Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function LeadQualificationPage() {
  return (
    <div className={`${font.className} lq min-h-screen overflow-x-clip bg-[#f8f9ff] text-[#0b1050]`}>
      <style>{css}</style>
      <div className="relative bg-[radial-gradient(ellipse_at_85%_30%,#e3dcff,transparent_50%),linear-gradient(#fff,#eef0ff)]">
        <svg aria-hidden viewBox="0 0 1000 90" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-20 w-full">
          <path d="M0 40C200 0 340 80 560 62S850 0 1000 50V90H0Z" fill="#dcdcff" fillOpacity=".6" />
          <path d="M0 65C220 35 400 95 640 72S900 45 1000 66V90H0Z" fill="#f6f7ff" />
        </svg>
        <Header />
        <main><Hero /></main>
      </div>
      <Process />
      <Details />
      <CallToAction />
    </div>
  );
}