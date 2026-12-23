"use client";

import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import {
  ArrowRight, ChartNoAxesColumn, Check, ChevronDown, Globe, Handshake, LucideIcon, Megaphone, Menu, MessageCircle,
  Phone, Play, Rocket, SlidersHorizontal, SquarePen, Target, Users, Pencil, Sparkles, X, Zap,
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
.orbit{stroke-dasharray:700 300;animation:sa-dash 9s linear infinite}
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
  const nav = ["Product", "AI Agents", "Solutions", "Industries", "Resources", "Pricing"];
  return (
    <header className={`${wrap} z-30 flex items-center justify-between gap-3 py-3`}>
      <Link href="/" className="flex items-center gap-2">
        <svg viewBox="0 0 62 58" className="h-9" stroke="#0a5cf0" strokeWidth="6" strokeLinecap="round"><path d="M3 27v10M13 18v26M24 24v16M35 3v52M46 14v30M58 22v14" /></svg>
        <span className="leading-tight"><b className="block text-xl font-extrabold">AWFI</b><span className="whitespace-nowrap text-xs font-bold">AI WorksForce</span></span>
      </Link>
      <nav aria-label="Main" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-4 bg-white p-5 shadow-xl lg:static lg:flex lg:flex-row lg:gap-5 lg:bg-transparent lg:p-0 lg:shadow-none`}>
        {nav.map((n) => (
          <Link key={n} href={`/${n.toLowerCase().replace(" ", "-")}`} className="flex items-center gap-1 whitespace-nowrap text-sm font-semibold hover:text-blue-600">{n}{n !== "Pricing" && <ChevronDown className="size-4" />}</Link>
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

const Label = ({ children }: { children: ReactNode }) => <p className="text-sm font-extrabold uppercase tracking-wide text-[#4a1fe0]">{children}</p>;
const Dot = () => <Check className="size-5 shrink-0 rounded-full bg-[#5b21e6] p-1 text-white" strokeWidth={4} />;
const h2 = "text-[clamp(1.75rem,5vw,2.4rem)] font-extrabold leading-tight tracking-tight";

function ScriptCard() {
  const scripts = ["Sales Call Script", "WhatsApp Message", "Marketing Script", "Follow-up Script", "Custom Script"];
  return (
    <div className="relative mx-auto w-full max-w-[420px] py-10 sm:mr-6">
      <svg aria-hidden viewBox="0 0 500 300" className="absolute -left-[14%] top-[10%] w-[128%] max-sm:hidden" fill="none"><ellipse className="orbit" cx="250" cy="150" rx="235" ry="85" transform="rotate(-14 250 150)" stroke="#a855f7" strokeWidth="3" pathLength={1000} /></svg>
      <Sparkles aria-hidden className="twinkle absolute -right-2 top-4 size-11 text-violet-600 sm:-right-8" />
      <div className="float relative">
        <span aria-hidden className="absolute inset-0 -rotate-[15deg] rounded-3xl bg-linear-to-br from-indigo-300/60 to-violet-400/60" />
        <span aria-hidden className="absolute inset-0 -rotate-[11deg] rounded-3xl bg-linear-to-br from-indigo-200 to-violet-300" />
        <div className="relative -rotate-6 rounded-3xl bg-white p-5 shadow-[0_30px_60px_-20px_rgba(76,29,200,.5)] sm:p-7">
          <h2 className="flex items-center gap-3 text-base font-extrabold sm:text-lg"><Sparkles className="size-6 shrink-0 text-violet-600" />Your Script, Ready in Seconds</h2>
          <ul className="mt-4 space-y-3">
            {scripts.map((t, i) => (
              <li key={t} className="flex items-center gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-indigo-100"><Check className="tick size-5 text-[#4a1fe0]" strokeWidth={4} style={delay(0.6 + i * 0.45)} /></span>
                <span className="flex-1 text-sm font-bold">{t}<i className="line mt-2 block h-px w-full bg-indigo-200" style={delay(0.6 + i * 0.45)} /></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

const features: [string, string, LucideIcon][] = [
  ["AI-Powered", "Create effective scripts in seconds", Zap],
  ["Audience Focused", "Tailored to your industry and customer", Target],
  ["Fully Customizable", "Adjust tone, length and style", SlidersHorizontal],
  ["Multi-Language", "Generate scripts in Hindi, English & Hinglish", Globe],
];

function Hero() {
  return (
    <section className={`${wrap} pb-6`}>
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-xl bg-violet-100 px-4 py-2 text-sm font-bold"><Pencil className="size-4 text-violet-700" />AI Script Agent</p>
          <h1 className="mt-5 text-[clamp(2.2rem,8vw,3.6rem)] font-extrabold leading-[1.12] tracking-tight">
            Create Persuasive<br />Scripts{" "}
            <span className="relative inline-block bg-linear-to-r from-[#0a3cf5] to-[#7c2cf0] bg-clip-text text-transparent">with AI
              <i aria-hidden className="line absolute -bottom-1 left-0 block h-1 w-full -rotate-1 rounded-full bg-violet-600" style={delay(0.8)} />
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-7">Generate high-converting, brand-aligned scripts for sales calls, WhatsApp, marketing, follow-ups and more —in seconds.</p>
          <div className="mt-6 flex flex-wrap gap-4 font-bold">
            <Link href="/get-started" className={`${blue} flex h-12 items-center gap-3 rounded-xl px-8`}>Get Started<ArrowRight className="nudge size-5" /></Link>
            <Link href="/demo" className="flex h-12 items-center gap-3 rounded-xl border border-[#0b1050] bg-white px-6"><Play className="size-5" strokeWidth={2.5} />Watch Demo</Link>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-10 gap-y-2 text-sm font-semibold">
            {["Faster", "Personalized", "Multi-Use"].map((t) => <li key={t} className="flex items-center gap-2"><Dot />{t}</li>)}
          </ul>
        </Reveal>
        <Reveal d={0.2}><ScriptCard /></Reveal>
      </div>
      <Reveal className="mt-6">
        <ul className={`grid gap-6 rounded-3xl border border-indigo-100 bg-linear-to-r from-[#eeeaff] to-[#f0ecff] p-6 sm:grid-cols-2 lg:grid-cols-4 ${soft}`}>
          {features.map(([title, text, Icon]) => (
            <li key={title} className="group flex gap-4 border-indigo-200 lg:border-l lg:pl-5 lg:first:border-0 lg:first:pl-0">
              <Icon className="size-10 shrink-0 text-[#5b21e6] transition group-hover:rotate-12 group-hover:scale-125" />
              <div><h3 className="font-extrabold">{title}</h3><p className="mt-1 text-sm leading-5">{text}</p></div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

const steps: [string, string, LucideIcon][] = [
  ["Set Your Goal", "Choose the purpose (sales, calling, follow-up, marketing, etc.).", Target],
  ["Define Your Audience", "Add your target audience, industry and key context.", Users],
  ["Generate with AI", "Get a ready-to-use, persuasive script in seconds.", Sparkles],
  ["Use & Improve", "Copy, customize and use it across your campaigns.", SquarePen],
];

function HowItWorks() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), 2400);
    return () => clearTimeout(t);
  }, [active]);
  return (
    <section className={`${wrap} grid items-center gap-8 py-8 lg:grid-cols-[2fr_3fr]`}>
      <Reveal>
        <Label>How It Works</Label>
        <span className="ml-12 mt-2 block h-0.5 w-10 bg-violet-400" />
        <h2 className={`${h2} mt-4`}>From Idea to<br />Ready-to-Use Script</h2>
        <p className="mt-5 max-w-sm text-lg leading-7">Get a high-quality, customized script in just a few simple steps.</p>
      </Reveal>
      <ol className="space-y-3">
        {steps.map(([title, text, Icon], i) => (
          <li key={title} className="relative" onMouseEnter={() => setActive(i)}>
            <Reveal d={i * 0.15} className="flex items-center gap-3 sm:gap-6">
              <span className={`relative z-10 grid size-9 shrink-0 place-items-center rounded-full bg-[#4a1fe0] font-extrabold text-white transition ${active === i ? "scale-125 ring-8 ring-violet-200" : ""}`}>{i + 1}</span>
              <div className={`flex flex-1 items-center gap-4 rounded-2xl border bg-white p-2 pr-4 transition duration-500 ${active === i ? "-translate-x-1 border-violet-400 shadow-[0_16px_34px_-14px_rgba(91,33,230,.55)]" : `border-indigo-50 ${soft}`}`}>
                <span className={`grid size-14 shrink-0 place-items-center rounded-full transition duration-500 ${active === i ? "bg-[#4a1fe0] text-white" : "bg-indigo-50 text-[#4a1fe0]"}`}><Icon className="size-7" /></span>
                <div><h3 className="font-extrabold">{title}</h3><p className="text-sm">{text}</p></div>
              </div>
            </Reveal>
            {i < 3 && <span aria-hidden className="absolute -bottom-6 left-[17px] top-1/2 border-l-2 border-dashed border-violet-300" />}
          </li>
        ))}
      </ol>
    </section>
  );
}

const cases: [string, string, LucideIcon, string, string][] = [
  ["AI Calling", "Natural, conversational and conversion-focused call scripts.", Phone, "from-[#eaf2ff] to-[#dfe9ff] border-blue-200", "text-blue-600"],
  ["WhatsApp Outreach", "Short, engaging and personalized message scripts.", MessageCircle, "from-[#f0fdf4] to-[#e2f9e9] border-green-200", "text-green-600"],
  ["Digital Marketing", "Generate ad copy, video scripts and campaign messages.", Megaphone, "from-[#fcefff] to-[#fae4f8] border-pink-200", "text-fuchsia-600"],
  ["Sales & Follow-ups", "Objection handling, nurturing and high-converting follow-up scripts.", Handshake, "from-[#fff8ec] to-[#fff0da] border-amber-200", "text-orange-500"],
];

function UseCases() {
  return (
    <section className={`${wrap} py-6`}>
      <div className="flex items-center justify-center gap-4"><i className="h-0.5 w-10 bg-violet-400" /><Label>Use Cases</Label><i className="h-0.5 w-10 bg-violet-400" /></div>
      <h2 className={`${h2} mt-2 text-center`}>One Agent, Multiple Script Needs</h2>
      <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cases.map(([title, text, Icon, bg, c], i) => (
          <li key={title}><Reveal d={i * 0.12} className="h-full">
            <div className={`group h-full rounded-2xl border bg-linear-to-b p-6 transition hover:-translate-y-2 ${bg} ${soft}`}>
              <Icon className={`size-10 transition group-hover:scale-125 ${c}`} />
              <h3 className="mt-4 text-lg font-extrabold">{title}</h3>
              <p className="mt-2 text-[15px] leading-6">{text}</p>
            </div>
          </Reveal></li>
        ))}
      </ul>
    </section>
  );
}

const impact: [string, string, string, LucideIcon][] = [
  ["3x", "Faster Script", "Creation", Rocket],
  ["50%+", "Higher", "Response Rate", ChartNoAxesColumn],
  ["40%+", "More", "Conversions", Target],
];

function Closing() {
  return (
    <section className={`${wrap} space-y-5 pb-12 pt-4`}>
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#070b3d] via-[#0d1260] to-[#2a0f8f] px-6 pb-14 pt-7 text-white sm:px-12">
          <svg aria-hidden viewBox="0 0 1000 100" preserveAspectRatio="none" className="wave absolute -left-[5%] bottom-0 h-16 w-[110%]">
            <path d="M0 40C150 10 290 95 480 80S800 30 1000 20V100H0Z" fill="#5b2be8" fillOpacity=".45" />
            <path d="M0 80C220 40 380 100 620 78S880 55 1000 70V100H0Z" fill="#2338d8" fillOpacity=".55" />
          </svg>
          <div className="relative grid gap-7 sm:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div className="sm:col-span-3 lg:col-span-1">
              <p className="text-xs font-extrabold uppercase text-violet-300">Business Impact</p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight">Turn Better<br />Scripts into<br /><span className="text-[#19d4ff]">Real Results</span></h2>
            </div>
            {impact.map(([value, a, b, Icon]) => (
              <div key={value + a} className="border-white/25 lg:border-l lg:pl-9">
                <span className="float grid size-14 place-items-center rounded-xl border border-white/20 bg-indigo-500/30"><Icon className="size-8" /></span>
                <p className="mt-3 text-3xl font-extrabold">{value}</p>
                <p className="leading-6">{a}<br />{b}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
      <Reveal>
        <div className={`flex flex-col gap-6 rounded-3xl border border-violet-200 bg-linear-to-r from-[#f7f6ff] to-[#eeebff] px-6 py-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between ${soft}`}>
          <h2 className="text-2xl font-extrabold leading-tight">Start Creating<br /><span className="bg-linear-to-r from-[#0a4cf5] to-[#7c2cf0] bg-clip-text text-transparent">High-Converting Scripts</span> Today</h2>
          <ul className="space-y-2 text-sm lg:border-l lg:border-violet-300 lg:pl-8">
            {["AI-powered script generation", "Personalized for your audience", "Ready for calling, WhatsApp, ads & more"].map((t) => <li key={t} className="flex items-center gap-3"><Dot />{t}</li>)}
          </ul>
          <Link href="/book-demo" className={`${blue} flex w-fit items-center gap-3 whitespace-nowrap rounded-xl px-7 py-3 font-bold transition hover:scale-105`}>Book a Live Demo<ArrowRight className="nudge size-5" /></Link>
        </div>
      </Reveal>
    </section>
  );
}

export default function ScriptAgentPage() {
  return (
    <div className={`${font.className} sa min-h-screen overflow-x-clip bg-[#fbfbff] text-[#0b1050]`}>
      <style>{css}</style>
      <div className="bg-[radial-gradient(ellipse_at_85%_30%,#e9e2ff,transparent_55%),linear-gradient(#fff,#fbfbff)]">
        <Header />
        <Hero />
      </div>
      <main>
        <HowItWorks />
        <UseCases />
        <Closing />
      </main>
    </div>
  );
}