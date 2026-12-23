"use client";

import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import {
  ArrowRight, Bell, Brain, CalendarDays, ChartNoAxesColumn, Check, ChevronDown, Database, Layers, LucideIcon, Mail, Menu,
  MessageSquareText, Phone, PhoneCall, Play, Send, User, X, Zap,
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
const pill = "inline-block rounded-full bg-indigo-100 px-5 py-1.5 text-sm font-extrabold text-[#2b16b0]";

function WhatsApp({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 32 32" className={className}>
      <path fill="#1fbf4a" d="M16 1.5A14.5 14.5 0 0 0 3.6 23.6L1.5 30.5l7.1-2A14.5 14.5 0 1 0 16 1.5Z" />
      <path fill="none" stroke="#fff" strokeWidth="2" d="M16 5a11 11 0 1 1-6 20.200L6.200 26l1.100-3.600A11 11 0 0 1 16 5Z" />
      <path fill="#fff" d="M12.3 10c.5 0 .9 0 1.200.8l1.200 2.900c.1.3 0 .6-.3 1l-.8 1c1.200 2.300 2.900 3.800 5.300 4.900l1-1.200c.3-.4.6-.4 1-.3l2.800 1.400c.4.2.6.4.5.900-.2 1.700-1.700 2.900-3.300 2.900-4.6 0-12-6.200-12-11.300 0-1.700 1.300-3 2.200-3Z" />
    </svg>
  );
}

const notes = [
  { title: "Follow-up Email Sent", time: "2 min ago", icon: <Mail className="size-1/2 text-blue-600" strokeWidth={2.5} />, done: true },
  { title: "WhatsApp Message Sent", time: "5 min ago", icon: <WhatsApp className="size-3/4" />, done: true },
  { title: "Call Scheduled", time: "Tomorrow, 10 AM", icon: <Phone className="size-1/2 fill-blue-600 text-blue-600" />, done: false },
];

/* Drawn on a 440 x 320 grid; cqw units (px / 4.4) keep it identical at every width */
function HeroArt() {
  return (
    <div className="@container mx-auto w-full max-w-[500px]">
      <div className="relative aspect-[440/320]">
        <svg aria-hidden viewBox="0 0 440 320" className="absolute inset-0 overflow-visible" fill="none">
          <defs><linearGradient id="blob" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#c7d2fe" stopOpacity=".15" /><stop offset="1" stopColor="#a78bfa" stopOpacity=".55" /></linearGradient></defs>
          <path d="M90 60C150-30 300-10 370 70S500 190 420 280 250 290 170 300 20 260 50 180 50 120 90 60Z" fill="url(#blob)" />
          <path d="M290 320C330 250 380 290 410 200S450 130 470 140V320Z" fill="#a78bfa" fillOpacity=".3" />
          <g stroke="#6d5cf5" strokeWidth="2"><path className="dash" d="M140 70C50 90 20 190 150 230" /><path className="dash" d="M140 130C55 160 60 260 165 278" /></g>
        </svg>
        <div className=" absolute left-[18%] top-[2%] z-10 size-[15cqw]">
          <span aria-hidden className="ping absolute inset-0 rounded-full bg-violet-400" />
          <span className="relative grid size-full place-items-center rounded-full bg-linear-to-br from-[#8b5cf6] to-[#3b16d0] text-white shadow-xl"><Bell className="ring-bell size-1/2" /></span>
          <svg aria-hidden viewBox="0 0 20 20" className="absolute -right-[18%] -top-[6%] w-[30%]" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round"><path d="M3 8l3-6M9 13l8-4" /></svg>
        </div>
        <ul className="absolute left-[27%] top-[16%] w-[69cqw] -rotate-6 space-y-[1cqw]">
          {notes.map((n, i) => (
            <li key={n.title}><Reveal d={0.3 + i * 0.4}>
              <div className=" flex h-[19cqw] items-center gap-[3cqw] rounded-[3cqw] bg-white/95 px-[3cqw] shadow-[0_18px_36px_-16px_rgba(55,48,163,.45)]" style={delay(i * 0.5)}>
                <span className="grid size-[11cqw] shrink-0 place-items-center rounded-full bg-indigo-50">{n.icon}</span>
                <div className="min-w-0 flex-1 whitespace-nowrap"><h3 className="text-[3.4cqw] font-extrabold">{n.title}</h3><p className="text-[3cqw]">{n.time}</p></div>
                {n.done ? <Check className="tick mb-[7cqw] size-[5cqw] shrink-0 rounded-full bg-emerald-500 p-[1cqw] text-white" strokeWidth={4} style={delay(1 + i * 0.4)} /> : <CalendarDays className="size-[5.5cqw] text-blue-600" />}
              </div>
            </Reveal></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className={`${wrap} grid items-center gap-8 pb-10 pt-4 lg:grid-cols-[1.15fr_1fr]`}>
      <Reveal>
        <p className={`${pill} !text-[#0b1050]`}><Send className="mr-2 inline size-5 text-blue-600" />AI Follow-Up Agent</p>
        <h1 className="mt-5 text-[clamp(1.9rem,7.5vw,3.1rem)] font-extrabold leading-[1.15] tracking-tight">
          Never Miss a Lead Again<br />with{" "}
          <span className="relative inline-block"><span className={grad}>AI Follow-Up Agent</span>
            <svg aria-hidden viewBox="0 0 100 8" preserveAspectRatio="none" className="absolute -bottom-2 right-0 h-2 w-[36%]"><path d="M1 6Q50 0 99 3" fill="none" stroke="#5b21e6" strokeWidth="2.5" strokeLinecap="round" /></svg>
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-7">Automatically follow up with your leads via email, WhatsApp, and calls — and turn more conversations into customers.</p>
        <div className="mt-7 flex flex-wrap gap-4 font-bold">
          <Link href="/free-trial" className={`${blue} flex h-12 items-center gap-3 rounded-xl px-7`}>Start Free Trial<ArrowRight className="nudge size-5" /></Link>
          <Link href="/demo" className="flex h-12 items-center gap-3 rounded-xl border border-[#0b1050] bg-white px-7"><Play className="size-5" strokeWidth={3} />Watch Demo</Link>
        </div>
      </Reveal>
      <HeroArt />
    </section>
  );
}

const steps: { title: string; text: string; Icon: LucideIcon; circle: string; card: string }[] = [
  { title: "AI Call Completed", text: "Customer response and call summary is captured from the AI call.", Icon: Phone, circle: "bg-green-100 [&>span]:bg-[#16b84e] [&>span]:text-white", card: "border-indigo-100" },
  { title: "Analyze & Plan Follow-Up", text: "AI understands the response, intent and next best action.", Icon: Brain, circle: "bg-violet-100 text-violet-600", card: "border-violet-200" },
  { title: "Create & Send Follow-Up", text: "Generates a personalized follow-up (Call / WhatsApp / Email) at the right time.", Icon: MessageSquareText, circle: "bg-emerald-100 text-emerald-600", card: "border-teal-200" },
  { title: "Save in Lead", text: "Automatically saves the follow-up details, response and next activity in the lead.", Icon: Database, circle: "bg-blue-100 text-blue-600", card: "border-blue-200" },
];

function HowItWorks() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), 2400);
    return () => clearTimeout(t);
  }, [active]);
  return (
    <section className="bg-linear-to-b from-[#fbfbff] to-[#eef0ff] py-8">
      <div className={`${wrap} text-center`}>
        <Reveal>
          <p className={pill}>How It Works</p>
          <h2 className="mt-2 text-[clamp(1.7rem,5vw,2.5rem)] font-extrabold tracking-tight">From Call End to <span className={grad}>Saved Follow-Up</span></h2>
          <p className="text-base sm:text-lg">Automatically turns every AI call outcome into a proper follow-up and updates the lead.</p>
        </Reveal>
        <ol className="mt-14 grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, text, Icon, circle, card }, i) => (
            <li key={title} className="relative" onMouseEnter={() => setActive(i)}>
              <Reveal d={i * 0.2} className="h-full">
                <div className={`relative h-full rounded-3xl border bg-white px-4 pb-5 pt-14 transition duration-500 ${card} ${active === i ? "-translate-y-2 shadow-[0_24px_44px_-16px_rgba(55,48,163,.5)]" : soft}`}>
                  <div className={`absolute -top-10 left-1/2 grid size-24 -translate-x-1/2 place-items-center rounded-full transition duration-500 ${circle} ${active === i ? "scale-110" : ""}`}>
                    <span className="relative grid size-16 place-items-center rounded-full">
                      <Icon className="size-9" strokeWidth={2.2} />
                      {i === 3 && <Check className="absolute bottom-1 right-0 size-7 rounded-full border-2 border-blue-600 bg-white p-1" strokeWidth={4} />}
                    </span>
                  </div>
                  {i === 0 && (
                    <svg aria-hidden viewBox="0 0 126 24" className="mx-auto mb-1 h-6 w-32" stroke="#6d5cf5" strokeWidth="3" strokeLinecap="round">
                      {[4, 8, 14, 20, 12, 22, 16, 8, 18, 12, 20, 14, 8, 16, 10, 6, 12, 4].map((h, k) => <line key={k} className="eq origin-center" style={delay(k * 0.08)} x1={4 + k * 7} x2={4 + k * 7} y1={12 - h / 2} y2={12 + h / 2} />)}
                    </svg>
                  )}
                  <h3 className="mx-auto max-w-[200px] text-lg font-extrabold leading-6">{title}</h3>
                  <p className="mt-2 text-sm leading-6">{text}</p>
                </div>
              </Reveal>
              {i < 3 && <span aria-hidden className="absolute -right-10 top-1/2 z-10 hidden size-8 place-items-center rounded-full bg-[#5b35e8] text-white ring-4 ring-violet-100 lg:grid"><ArrowRight className="nudge size-5" /></span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const saved: [string, string, LucideIcon, string][] = [
  ["Call Summary", "Key points from the AI call.", PhoneCall, "bg-green-100 text-green-600"],
  ["Customer Response", "Interest, queries and intent (e.g. Interested / Not Interested / Later).", MessageSquareText, "bg-fuchsia-100 text-fuchsia-600"],
  ["Follow-Up Details", "Message, channel (Call / WhatsApp / Email) and time.", Send, "bg-blue-100 text-blue-600"],
  ["Next Action", "Next follow-up date, reminder or task for the team.", CalendarDays, "bg-indigo-100 text-indigo-600"],
];

function SavedInLead() {
  return (
    <section className={`${wrap} py-4`}>
      <div className="grid items-center gap-8 rounded-3xl bg-linear-to-r from-[#eceaff] via-[#f3f2ff] to-[#eae8ff] p-5 sm:p-8 lg:grid-cols-[1fr_2fr]">
        <Reveal>
          <div className="relative mx-auto max-w-[300px]">
            <span aria-hidden className="absolute inset-0 -translate-x-3 -rotate-[13deg] rounded-2xl bg-indigo-300/60" />
            <span aria-hidden className="absolute inset-0 -translate-x-1 -rotate-[9deg] rounded-2xl bg-violet-300/60" />
            <div className={`relative -rotate-6 rounded-2xl bg-white p-4 ${soft}`}>
              <h3 className="flex items-center gap-3 rounded-xl bg-indigo-50 p-3 text-sm font-extrabold"><User className="size-8 shrink-0 text-blue-700" /><span>Lead Record <small className="whitespace-nowrap">(Auto Updated)</small></span></h3>
              <ul className="mt-3">
                {["Call Summary", "Customer Response", "Follow-Up Sent", "Next Action"].map((t, i) => (
                  <li key={t} className="ml-4 flex items-center gap-3 text-sm"><Check className="tick size-5 rounded-full bg-emerald-500 p-1 text-white" strokeWidth={4} style={delay(0.5 + i * 0.4)} /><span className="flex-1 border-b border-indigo-100 py-2">{t}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
        <div>
          <div className="flex items-center"><i aria-hidden className="size-2 rounded-full bg-violet-600" /><i aria-hidden className="h-px w-8 bg-violet-500 sm:w-20" /><h2 className="rounded-full bg-violet-200/70 px-6 py-2 text-lg font-extrabold sm:text-xl">What Gets Saved in the Lead</h2></div>
          <ul className="mt-5 grid gap-4 border-violet-400 sm:grid-cols-2 lg:border-l-2 lg:pl-5">
            {saved.map(([title, text, Icon, c], i) => (
              <li key={title}><Reveal d={i * 0.15} className="h-full">
                <div className={`flex h-full items-center gap-3 rounded-2xl bg-white p-3 transition hover:-translate-y-1 ${soft}`}>
                  <span className={`grid size-14 shrink-0 place-items-center rounded-full ${c}`}><Icon className="size-7" /></span>
                  <div><h3 className="font-extrabold">{title}</h3><p className="text-[13px] leading-5">{text}</p></div>
                </div>
              </Reveal></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const benefits: [string, string, string, LucideIcon][] = [
  ["3x", "Faster Follow-Ups", "", Zap],
  ["60%+", "Higher Conversions", "", ChartNoAxesColumn],
  ["100%", "Lead Records", "Auto-Updated", Layers],
];

function Closing() {
  return (
    <section className={`${wrap} space-y-6 pb-12 pt-3`}>
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#070b3d] via-[#0d1260] to-[#2a0f8f] px-6 pb-16 pt-8 text-white sm:px-10">
          <svg aria-hidden viewBox="0 0 1000 110" preserveAspectRatio="none" className="wave absolute -left-[5%] bottom-0 h-24 w-[110%]">
            <path d="M0 75C130 0 260 30 420 80S760 100 1000 20V110H0Z" fill="#2b4cf0" fillOpacity=".55" />
            <path d="M0 95C200 60 360 110 600 100S870 45 1000 55V110H0Z" fill="#8b3cf0" fillOpacity=".55" />
          </svg>
          <div className="relative grid items-center gap-8 text-center sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
            <div className="text-left sm:col-span-3 lg:col-span-1">
              <p className="inline-block rounded-full bg-indigo-500/50 px-4 py-1 text-sm font-bold">Key Business Benefits</p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight">Turn Every AI Call<br />into a <span className="text-[#19d4ff]">Structured<br />Follow-Up</span></h2>
            </div>
            {benefits.map(([value, a, b, Icon]) => (
              <div key={a} className="border-white/25 lg:border-l">
                <Icon className=" mx-auto size-11 text-indigo-300" />
                <p className="mt-2 text-3xl font-extrabold">{value}</p>
                <p>{a}{b && <><br />{b}</>}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
      <Reveal>
        <div className={`flex flex-col items-start gap-5 rounded-3xl border border-violet-200 bg-linear-to-r from-[#f1efff] to-[#e9e7ff] px-6 py-7 sm:px-12 md:flex-row md:items-center ${soft}`}>
          <svg aria-hidden viewBox="0 0 64 64" className=" size-16 shrink-0" fill="none" stroke="#4a1fe0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M51 27a23 23 0 1 1-14-14" /><path d="M39 30a11 11 0 1 1-6-7" /><path d="M30 34 48 16M46 7l1 10 10 1 4-5-9-2-1-8Z" />
          </svg>
          <div className="flex-1"><h2 className="text-2xl font-extrabold">Let AI Handle Your Follow-Ups</h2><p>Stay connected, build stronger relationships and grow your business.</p></div>
          <Link href="/book-demo" className={`${blue} flex items-center gap-3 whitespace-nowrap rounded-xl px-8 py-4 font-bold transition hover:scale-105`}>Book a Free Demo<ArrowRight className="nudge size-5" /></Link>
        </div>
      </Reveal>
    </section>
  );
}

export default function FollowUpAgentPage() {
  return (
    <div className={`${font.className} sa min-h-screen overflow-x-clip bg-[#fbfbff] text-[#0b1050]`}>
      <style>{css}</style>
      <div className="bg-[radial-gradient(ellipse_at_90%_60%,#ddd6ff,transparent_50%),linear-gradient(#fff,#eef1ff)]">
        <Header />
        <Hero />
      </div>
      <main>
        <HowItWorks />
        <SavedInLead />
        <Closing />
      </main>
    </div>
  );
}