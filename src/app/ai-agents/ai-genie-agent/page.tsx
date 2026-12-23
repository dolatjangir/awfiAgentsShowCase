"use client";

import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import {
  ArrowRight, CalendarDays, ChartNoAxesColumn, Check, ChevronDown, Database, FileText, Flame, Layers, Lightbulb, LucideIcon, Menu,
  MessageCircleMore, Play, Search, Snowflake, Target, TrendingUp, User, UsersRound, Waves, X,
} from "lucide-react";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

const css = `
.rv{opacity:0;translate:0 24px;transition:opacity .7s var(--d,0s),translate .7s var(--d,0s)}
.rv.on{opacity:1;translate:none}
@keyframes sa-float{50%{translate:0 -10px}}
@keyframes sa-nudge{50%{translate:5px 0}}
@keyframes sa-tick{from{scale:0;rotate:-60deg}70%{scale:1.3}}
@keyframes sa-line{from{width:0}}
@keyframes sa-twinkle{50%{scale:.65;rotate:45deg;opacity:.6}}
@keyframes sa-dash{to{stroke-dashoffset:-1000}}
@keyframes sa-wave{50%{translate:-4% 0}}
.float{animation:sa-float 5s var(--d,0s) ease-in-out infinite}
.nudge{animation:sa-nudge 1.2s ease-in-out infinite}
.tick{animation:sa-tick .6s var(--d,0s) both}
.line{animation:sa-line .8s var(--d,0s) both}
.twinkle{animation:sa-twinkle 2.4s ease-in-out infinite}
.dash{stroke-dasharray:6 7;animation:sa-dash 30s linear infinite}
@keyframes sa-eq{50%{scale:1 .35}}
@keyframes sa-ring{0%,30%,100%{rotate:0deg}5%,15%{rotate:16deg}10%,20%{rotate:-16deg}}
@keyframes sa-ping{from{scale:1;opacity:.6}to{scale:1.5;opacity:0}}
.eq{animation:sa-eq 1s var(--d,0s) ease-in-out infinite}
.ring-bell{animation:sa-ring 3s ease-in-out infinite}
.blink{transform-box:fill-box;transform-origin:center;animation:sa-blink 4s infinite}
@keyframes sa-blink{0%,92%,100%{scale:1}96%{scale:1 .1}}
.rise{animation:sa-rise .5s var(--d,0s) both}
@keyframes sa-rise{from{opacity:0;translate:0 10px}}
.glow{animation:sa-glow 2.4s ease-in-out infinite}
@keyframes sa-glow{0%,100%{box-shadow:0 14px 30px -8px rgba(79,61,245,.6)}50%{box-shadow:0 0 42px rgba(124,58,237,.8)}}
.ping{animation:sa-ping 2s ease-out infinite}
.wave{animation:sa-wave 8s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.sa *{animation:none!important;transition:none!important}.rv{opacity:1;translate:none}}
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

const grad = "bg-linear-to-r from-[#0a4cf5] to-[#7c2cf0] bg-clip-text text-transparent";
const pill = "inline-flex items-center gap-2 rounded-full bg-indigo-100 px-5 py-1.5 text-sm font-extrabold text-[#2b16b0]";

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M10 3c1 6 2.500 8 9 9-6.500 1-8 3-9 9-1-6-2.500-8-9-9 6.500-1 8-3 9-9ZM19 2c.4 2 1 2.600 3 3-2 .4-2.600 1-3 3-.4-2-1-2.600-3-3 2-.4 2.600-1 3-3Z" />
    </svg>
  );
}

const voice = "M2 10v4M7 6v12M12 2v20M17 7v10M22 10v4";

function Robot() {
  return (
    <svg role="img" aria-label="AI Genie robot" viewBox="0 0 300 320" className="float w-full drop-shadow-[0_22px_22px_rgba(76,29,200,.28)]">
      <defs>
        <linearGradient id="shell" x1="0" y1="0" x2="1" y2="1"><stop offset=".25" stopColor="#fff" /><stop offset="1" stopColor="#b9bdf5" /></linearGradient>
        <linearGradient id="tail" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#6d4df5" /><stop offset="1" stopColor="#a78bfa" stopOpacity=".15" /></linearGradient>
        <linearGradient id="face" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#1b1760" /><stop offset="1" stopColor="#05041f" /></linearGradient>
      </defs>
      <ellipse className="dash" cx="150" cy="240" rx="120" ry="34" transform="rotate(-12 150 240)" fill="none" stroke="#a78bfa" strokeWidth="2" />
      <path d="M118 225c0 40 62 38 50 66-7 17-42 24-92 14 50 26 128 16 132-22 3-28-36-34-30-60Z" fill="url(#tail)" />
      <path d="M108 172q42-18 84 0 2 58-42 66-44-8-42-66Z" fill="url(#shell)" />
      <g stroke="url(#shell)" strokeWidth="21" strokeLinecap="round" fill="none">
        <path d="M110 185Q75 205 45 176" /><path d="M190 185q35 18 62-16" />
      </g>
      <g fill="#4a35c8"><circle cx="40" cy="170" r="13" /><path d="M250 168q2-22 14-26l4 14 14-6q2 22-20 28Z" /></g>
      <circle cx="150" cy="200" r="21" fill="#5b35e8" />
      <path d={voice} transform="translate(138 188)" stroke="#fff" strokeWidth="2.500" strokeLinecap="round" />
      <path d="M150 42C138 30 160 22 150 4c34 12 30 34 14 42Z" fill="#8b7cf6" />
      <rect x="72" y="40" width="156" height="128" rx="62" fill="url(#shell)" />
      <g fill="#3346d8"><rect x="60" y="82" width="22" height="46" rx="11" /><rect x="218" y="82" width="22" height="46" rx="11" /></g>
      <rect x="90" y="66" width="120" height="84" rx="38" fill="url(#face)" />
      <g className="blink" fill="none" stroke="#35e4ff" strokeWidth="7" strokeLinecap="round"><path d="M111 106q12-18 24 0" /><path d="M165 106q12-18 24 0" /></g>
      <path d="M137 121q13 17 26 0Z" fill="#35e4ff" />
      <path d="M150 46l11 11-11 13-11-13Z" fill="#c4b5fd" />
    </svg>
  );
}

function Chat() {
  const rows: [string, string, LucideIcon, string][] = [["Hot", "18", Flame, "text-rose-500"], ["Warm", "27", Waves, "text-orange-500"], ["Cold", "54", Snowflake, "text-blue-500"]];
  return (
    <div className="relative w-full max-w-[320px] space-y-3">
      <svg aria-hidden viewBox="0 0 30 30" className="twinkle absolute -right-3 -top-6 size-8" stroke="#6d28d9" strokeWidth="3" strokeLinecap="round"><path d="M4 12l2-9M12 16l9-10M15 24l11-3" /></svg>
      <Reveal d={0.4}>
        <p className={`flex items-center gap-3 rounded-2xl rounded-bl-none border border-indigo-100 bg-[#eef0ff] p-4 text-sm font-semibold ${soft}`}>
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-indigo-200 text-blue-700"><User className="size-5" fill="currentColor" /></span>Show me all hot leads from last 7 days.
        </p>
      </Reveal>
      <Reveal d={1.3}>
        <div className={`flex gap-3 rounded-3xl border border-indigo-100 bg-white/90 p-4 ${soft}`}>
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#8b5cf6] to-[#3b16d0]"><svg aria-hidden viewBox="0 0 24 24" className="size-6" stroke="#fff" strokeWidth="2.500" strokeLinecap="round"><path d={voice} /></svg></span>
          <div className="flex-1">
            <h3 className="font-extrabold">AI Genie</h3>
            <p className="text-sm">Here are 18 Hot leads from the last 7 days.</p>
            <ul className="mt-2 space-y-1.5">
              {rows.map(([name, n, Icon, c], i) => (
                <li key={name} className="rise flex items-center gap-2 rounded-lg bg-indigo-50 px-2 py-1 text-sm font-extrabold" style={delay(2 + i * 0.35)}><Icon className={`size-4 ${c}`} />{name}: {n}</li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

const quick: [string, LucideIcon][] = [["Chat with Your CRM", Database], ["Find & Analyze Leads", Search], ["Use Your Business Docs", FileText], ["Get Context-Aware Insights", Sparkle as unknown as LucideIcon]];

function Hero() {
  return (
    <section className={`${wrap} pb-4 pt-3`}>
      <div className="grid items-center gap-6 md:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr]">
        <Reveal className="md:col-span-2 lg:col-span-1">
          <p className={pill}><Sparkle className="size-5 text-violet-600" />AI Genie Agent</p>
          <h1 className="mt-4 text-[clamp(2.1rem,7vw,3.2rem)] font-extrabold leading-[1.12] tracking-tight">Your Intelligent<br />CRM Assistant</h1>
          <p className="mt-4 max-w-md text-base leading-7">Meet <b className={`text-xl ${grad}`}>AI Genie</b> — your AI chat assistant that understands your CRM leads, follow-ups, documents and business context.</p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm font-bold">
            <Link href="/try-genie" className={`${blue} flex h-11 items-center gap-3 rounded-xl px-6`}>Try AI Genie<ArrowRight className="nudge size-4" /></Link>
            <Link href="/demo" className="flex h-11 items-center gap-3 rounded-xl border border-[#0b1050] bg-white px-4"><Play className="size-4" strokeWidth={3} />Watch How It Works</Link>
          </div>
        </Reveal>
        <div className="mx-auto w-full max-w-[320px]"><Robot /></div>
        <div className="flex justify-center"><Chat /></div>
      </div>
      <Reveal className="mt-4">
        <ul className={`grid gap-4 rounded-2xl border border-indigo-100 bg-white/70 px-6 py-4 sm:grid-cols-2 lg:flex lg:justify-between ${soft}`}>
          {quick.map(([t, Icon]) => (
            <li key={t} className="group flex flex-1 items-center justify-center gap-4 border-indigo-200 text-sm font-extrabold max-sm:justify-start lg:border-l lg:first:border-0"><Icon className="size-7 shrink-0 text-[#4a1fe0] transition group-hover:scale-125" />{t}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

const does: [string, string, LucideIcon, string][] = [
  ["Know About Any Lead", "Get complete details — status, follow-ups, notes and history.", UsersRound, "text-blue-600"],
  ["Find Qualified Leads", "Get Hot, Warm or Cold leads instantly or let AI categorize them based on your data.", ChartNoAxesColumn, "text-violet-600"],
  ["Ask About Documents (RAG)", "Query your business documents (proposals, brochures, SOPs, etc.) and get accurate answers.", FileText, "text-blue-600"],
  ["Context-Based Search", "Find leads using natural questions like “show leads interested in commercial property”.", Lightbulb, "text-violet-600"],
];

function WhatItDoes() {
  return (
    <section className={`${wrap} grid items-center gap-8 py-4 lg:grid-cols-[2fr_3fr]`}>
      <Reveal>
        <p className={pill}>What AI Genie Does</p>
        <h2 className="mt-3 text-[clamp(1.6rem,4.5vw,2.2rem)] font-extrabold leading-tight tracking-tight">Turn Your CRM Data<br />into Instant Answers</h2>
        <p className="mt-4 max-w-md leading-7">Get lead insights, find the right leads, and understand your business — just by asking in natural language.</p>
      </Reveal>
      <ul className="grid gap-3 sm:grid-cols-2">
        {does.map(([title, text, Icon, c], i) => (
          <li key={title}><Reveal d={i * 0.15} className="h-full">
            <div className={`group flex h-full gap-4 rounded-2xl border border-indigo-100 bg-white p-4 transition hover:-translate-y-1.5 hover:border-violet-300 ${soft}`}>
              <Icon className={`mt-2 size-10 shrink-0 transition group-hover:scale-125 ${c}`} />
              <div><h3 className="font-extrabold">{title}</h3><p className="mt-1 text-[13px] leading-5">{text}</p></div>
            </div>
          </Reveal></li>
        ))}
      </ul>
    </section>
  );
}

const sources: [string, LucideIcon][] = [["CRM Leads Data", Database], ["Follow-ups & Interactions", CalendarDays], ["Business Documents (RAG)", FileText]];

function Understands() {
  return (
    <section className={`${wrap} py-3`}>
      <Reveal>
        <div className="grid items-center gap-5 rounded-3xl bg-linear-to-r from-[#e9e7ff] via-[#f1efff] to-[#e8e5ff] p-5 lg:grid-cols-[1.3fr_1.15fr_44px_.6fr_28px_1.35fr] lg:gap-2">
          <div>
            <h2 className="text-2xl font-extrabold leading-tight">How It Understands<br />Your Business</h2>
            <p className="mt-2 text-sm leading-6">AI Genie binderstogether your CRM, follow-ups and documents to give accurate, contextual answers.</p>
          </div>
          <ul className="space-y-3">
            {sources.map(([t, Icon], i) => (
              <li key={t} className={`rise flex h-11 items-center gap-3 rounded-xl bg-white px-4 text-[13px] font-bold ${soft}`} style={delay(i * 0.2)}><Icon className="size-6 shrink-0 text-violet-600" />{t}</li>
            ))}
          </ul>
          <svg aria-hidden viewBox="0 0 44 156" preserveAspectRatio="none" className="hidden h-[156px] w-full lg:block" fill="none" stroke="#2f7bf6" strokeWidth="2">
            {["M0 22C28 22 10 78 36 78", "M0 78H36", "M0 134C28 134 10 78 36 78"].map((p) => <path key={p} d={p} className="dash" />)}
            <path d="M34 72l8 6-8 6Z" fill="#2f7bf6" />
          </svg>
          <div className="glow mx-auto grid size-32 place-content-center justify-items-center rounded-3xl border-4 border-white/70 bg-linear-to-br from-[#4f3df5] to-[#4a0fb0] text-white">
            <Sparkle className="twinkle size-11" /><b className="mt-2 text-lg">AI Genie</b>
          </div>
          <ArrowRight aria-hidden className="nudge mx-auto size-7 text-violet-700 max-lg:rotate-90" strokeWidth={3} />
          <ul className={`divide-y divide-indigo-100 rounded-2xl bg-white/80 px-4 py-2 ${soft}`}>
            {["Understands your business context", "Analyzes and categorizes leads", "Finds the right information instantly"].map((t, i) => (
              <li key={t} className="flex items-center gap-3 py-2 text-[13px] font-semibold"><Check className="tick size-5 shrink-0 rounded-full bg-blue-600 p-1 text-white" strokeWidth={4} style={delay(1 + i * 0.4)} />{t}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

const questions: [string, LucideIcon][] = [
  ["Show me all hot leads this week.", MessageCircleMore], ["Give me the latest follow-up for Lead #453.", Layers],
  ["What does the proposal say about pricing?", FileText], ["Find leads interested in office space.", Target],
  ["Analyze my leads and categorize them into hot, warm and cold.", TrendingUp],
];

function Closing() {
  return (
    <section className={`${wrap} pb-12 pt-4`}>
      <div className="flex items-center justify-center gap-4 text-center"><i className="h-0.5 w-14 bg-blue-500 max-sm:hidden" /><h2 className="text-2xl font-extrabold">Example Questions You Can Ask</h2><i className="h-0.5 w-14 bg-blue-500 max-sm:hidden" /></div>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {questions.map(([q, Icon], i) => (
          <li key={q}><Reveal d={i * 0.12} className="h-full">
            <div className={`flex h-full gap-3 rounded-2xl border border-indigo-100 bg-white p-4 transition hover:-translate-y-2 ${soft}`}>
              <Icon className="size-8 shrink-0 text-[#4a1fe0]" /><p className="text-[13px] font-semibold leading-5">“{q}”</p>
            </div>
          </Reveal></li>
        ))}
      </ul>
      <Reveal className="mt-7">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#070b3d] via-[#141070] to-[#4a10b8] px-6 pb-12 pt-7 text-white sm:px-10">
          <svg aria-hidden viewBox="0 0 1000 90" preserveAspectRatio="none" className="wave absolute -left-[5%] bottom-0 h-16 w-[110%]">
            <path d="M0 30C160 0 300 85 520 65S860 40 1000 10V90H0Z" fill="#2b4cf0" fillOpacity=".5" />
            <path d="M0 70C220 40 420 95 660 80S900 45 1000 40V90H0Z" fill="#8b2cf0" fillOpacity=".55" />
          </svg>
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-5">
              <Sparkle className="twinkle size-16 shrink-0 text-fuchsia-300" />
              <h2 className="text-[clamp(1.5rem,4vw,1.9rem)] font-extrabold leading-tight">Try AI Genie Agent<br />for Your Business</h2>
            </div>
            <ul className="space-y-2 text-sm lg:border-l lg:border-white/25 lg:pl-8">
              {["Get instant answers from your CRM", "Find and analyze qualified leads", "Use your documents with RAG"].map((t) => <li key={t} className="flex items-center gap-3"><Check className="size-5 shrink-0 rounded-full bg-blue-500 p-1" strokeWidth={4} />{t}</li>)}
            </ul>
            <Link href="/book-demo" className="flex w-fit items-center gap-3 whitespace-nowrap rounded-xl bg-white px-7 py-3 font-extrabold text-[#0b1050] transition hover:scale-105">Book a Demo<ArrowRight className="nudge size-5 text-blue-600" /></Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function GenieAgentPage() {
  return (
    <div className={`${font.className} sa min-h-screen overflow-x-clip bg-[#fbfbff] text-[#0b1050]`}>
      <style>{css}</style>
      <div className="bg-[radial-gradient(ellipse_at_55%_40%,#dcd6ff,transparent_55%),linear-gradient(#fff,#f3f3ff)]">
        <Header />
        <Hero />
      </div>
      <main>
        <WhatItDoes />
        <Understands />
        <Closing />
      </main>
    </div>
  );
}