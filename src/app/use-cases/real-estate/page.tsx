"use client";

import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import {
  ArrowRight, CalendarDays, ChartNoAxesColumn, Check, ChevronDown, ChevronLeft, ChevronRight, Database, FileSearch, Handshake,
  House, Layers, LucideIcon, Menu, MessageCircleMore, PhoneCall, Play, SquarePen, User, Users, X, Zap,
} from "lucide-react";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

const css = `
.rv{opacity:0;translate:0 24px;transition:opacity .7s var(--d,0s),translate .7s var(--d,0s)}
.rv.on{opacity:1;translate:none}
@keyframes re-nudge{50%{translate:5px 0}}
@keyframes re-dash{to{stroke-dashoffset:-24}}
@keyframes re-tick{from{scale:0}70%{scale:1.3}}
@keyframes re-glow{50%{box-shadow:0 0 48px 6px rgba(139,92,246,.85)}}
@keyframes re-wave{50%{translate:-4% 0}}
@keyframes re-in{from{opacity:0;translate:14px 0}}
.nudge{animation:re-nudge 1.2s ease-in-out infinite}
.dash{stroke-dasharray:6 5;animation:re-dash 1s linear infinite}
.tick{animation:re-tick .6s var(--d,0s) both}
.glow{box-shadow:0 0 24px rgba(99,102,241,.8);animation:re-glow 2.4s ease-in-out infinite}
.wave{animation:re-wave 8s ease-in-out infinite}
.slide{animation:re-in .5s both}
html{scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){.re *{animation:none!important;transition:none!important}.rv{opacity:1;translate:none}}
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
  const nav = ["Product", "AI Agents", "CRM", "Automation", "Use Cases", "Resources", "Pricing"];
  return (
    <header className={`${wrap} z-30 flex items-center justify-between gap-3 py-3`}>
      <Link href="/" className="flex items-center gap-2">
        <svg viewBox="0 0 62 58" className="h-9" stroke="#0a5cf0" strokeWidth="6" strokeLinecap="round"><path d="M3 27v10M13 18v26M24 24v16M35 3v52M46 14v30M58 22v14" /></svg>
        <span className="leading-tight"><b className="block text-xl font-extrabold">AWFI</b><span className="whitespace-nowrap text-xs font-bold">AI WorksForce</span></span>
      </Link>
      <nav aria-label="Main" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-4 bg-white p-5 shadow-xl lg:static lg:flex lg:flex-row lg:gap-5 lg:bg-transparent lg:p-0 lg:shadow-none`}>
        {nav.map((n) => (
          <Link key={n} href={`/${n.toLowerCase().replace(" ", "-")}`} className={`flex items-center gap-1 whitespace-nowrap text-sm font-semibold hover:text-blue-600 ${n === "Use Cases" ? "text-blue-700" : ""}`}>{n}{n !== "CRM" && n !== "Pricing" && <ChevronDown className="size-4" />}</Link>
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

const WHATSAPP = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22256%22 height=%22258%22 viewBox=%220 0 256 258%22%3E%3Cdefs%3E%3ClinearGradient id=%22SVGK3KZq49U%22 x1=%2250%25%22 x2=%2250%25%22 y1=%22100%25%22 y2=%220%25%22%3E%3Cstop offset=%220%25%22 stop-color=%22%231faf38%22/%3E%3Cstop offset=%22100%25%22 stop-color=%22%2360d669%22/%3E%3C/linearGradient%3E%3ClinearGradient id=%22SVGefMkoEOd%22 x1=%2250%25%22 x2=%2250%25%22 y1=%22100%25%22 y2=%220%25%22%3E%3Cstop offset=%220%25%22 stop-color=%22%23f9f9f9%22/%3E%3Cstop offset=%22100%25%22 stop-color=%22%23fff%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath fill=%22url(%23SVGK3KZq49U)%22 d=%22M5.463 127.456c-.006 21.677 5.658 42.843 16.428 61.499L4.433 252.697l65.232-17.104a123 123 0 0 0 58.8 14.97h.054c67.815 0 123.018-55.183 123.047-123.01c.013-32.867-12.775-63.773-36.009-87.025c-23.23-23.25-54.125-36.061-87.043-36.076c-67.823 0-123.022 55.18-123.05 123.004%22/%3E%3Cpath fill=%22url(%23SVGefMkoEOd)%22 d=%22M1.07 127.416c-.007 22.457 5.86 44.38 17.014 63.704L0 257.147l67.571-17.717c18.618 10.151 39.58 15.503 60.91 15.511h.055c70.248 0 127.434-57.168 127.464-127.423c.012-34.048-13.236-66.065-37.3-90.15C194.633 13.286 162.633.014 128.536 0C58.276 0 1.099 57.16 1.071 127.416m40.24 60.376l-2.523-4.005c-10.606-16.864-16.204-36.352-16.196-56.363C22.614 69.029 70.138 21.52 128.576 21.52c28.3.012 54.896 11.044 74.9 31.06c20.003 20.018 31.01 46.628 31.003 74.93c-.026 58.395-47.551 105.91-105.943 105.91h-.042c-19.013-.01-37.66-5.116-53.922-14.765l-3.87-2.295l-40.098 10.513z%22/%3E%3Cpath fill=%22%23fff%22 d=%22M96.678 74.148c-2.386-5.303-4.897-5.41-7.166-5.503c-1.858-.08-3.982-.074-6.104-.074c-2.124 0-5.575.799-8.492 3.984c-2.92 3.188-11.148 10.892-11.148 26.561s11.413 30.813 13.004 32.94c1.593 2.123 22.033 35.307 54.405 48.073c26.904 10.609 32.379 8.499 38.218 7.967c5.84-.53 18.844-7.702 21.497-15.139c2.655-7.436 2.655-13.81 1.859-15.142c-.796-1.327-2.92-2.124-6.105-3.716s-18.844-9.298-21.763-10.361c-2.92-1.062-5.043-1.592-7.167 1.597c-2.124 3.184-8.223 10.356-10.082 12.48c-1.857 2.129-3.716 2.394-6.9.801c-3.187-1.598-13.444-4.957-25.613-15.806c-9.468-8.442-15.86-18.867-17.718-22.056c-1.858-3.184-.199-4.91 1.398-6.497c1.431-1.427 3.186-3.719 4.78-5.578c1.588-1.86 2.118-3.187 3.18-5.311c1.063-2.126.531-3.986-.264-5.579c-.798-1.593-6.987-17.343-9.819-23.64%22/%3E%3C/svg%3E";
// eslint-disable-next-line @next/next/no-img-element
const WhatsApp = ({ className = "size-6" }: { className?: string }) => <img src={WHATSAPP} alt="WhatsApp" className={className} />;
const grad = "bg-linear-to-r from-[#0a4cf5] to-[#7c2cf0] bg-clip-text text-transparent";
const dark = "relative overflow-hidden bg-linear-to-br from-[#070b35] via-[#10135c] to-[#2c1190] text-white";

function Waves() {
  return (
    <svg aria-hidden viewBox="0 0 1000 90" preserveAspectRatio="none" className="wave absolute -left-[5%] bottom-0 h-16 w-[110%]">
      <path d="M0 30C160 0 300 85 520 65S860 40 1000 10V90H0Z" fill="#2b4cf0" fillOpacity=".5" />
      <path d="M0 70C220 40 420 95 660 80S900 45 1000 40V90H0Z" fill="#8b2cf0" fillOpacity=".55" />
    </svg>
  );
}

function Building() {
  return (
    <svg role="img" aria-label="Modern apartment building" viewBox="0 0 220 200" className="w-full">
      <ellipse cx="110" cy="190" rx="108" ry="10" fill="#f59e0b" opacity=".25" />
      <path d="M30 45 100 8v182H30Z" fill="#c9cdea" /><path d="M100 8l92 40v142h-92Z" fill="#f4f1ff" />
      <path d="M22 45 100 4l100 44v9L100 16 22 57Z" fill="#fff" />
      {[62, 105, 148].map((y) => (
        <g key={y}>
          <path d={`M42 ${y}l46-12v28l-46 8Z M112 ${y - 10}l30 9v28l-30-5Z M152 ${y + 3}l28 8v26l-28-5Z`} fill="#ffd27a" />
          <path d={`M26 ${y + 32}l74-13 96 19v5l-96-18-74 13Z`} fill="#6b6fae" />
        </g>
      ))}
      <g fill="#166534"><circle cx="24" cy="174" r="17" /><circle cx="198" cy="176" r="15" /><circle cx="44" cy="183" r="10" /></g>
    </svg>
  );
}

function Room({ tone }: { tone: number }) {
  const [wall, sofa] = [["#f3e3cd", "#b98a62"], ["#e9e4dc", "#8d7b6a"], ["#efdfd0", "#a86f4e"]][tone];
  return (
    <svg aria-hidden viewBox="0 0 90 56" className="w-full rounded-md">
      <rect width="90" height="56" fill={wall} /><path d="M0 40h90v16H0Z" fill="#c9a27c" />
      <rect x={8 + tone * 6} y="6" width="36" height="28" fill="#dbeeff" stroke="#fff" strokeWidth="2" />
      <path d={`M${26 + tone * 6} 6v28`} stroke="#fff" strokeWidth="2" />
      <g fill={sofa}><rect x="34" y="31" width="46" height="13" rx="4" /><rect x="30" y="37" width="54" height="11" rx="3" /></g>
      <ellipse cx="25" cy="49" rx="12" ry="3" fill="#6b4a32" />
    </svg>
  );
}

const actions: [string, ReactNode][] = [
  ["Qualify Lead", <User key="u" className="size-6 text-blue-700" />], ["Match Properties", <House key="h" className="size-6 text-blue-700" />],
  ["Send Follow-Up", <WhatsApp key="w" />], ["Update in CRM", <Database key="d" className="size-6 text-blue-700" />],
];
const statusTop = ["sm:top-[2px]", "sm:top-[55px]", "sm:top-[109px]", "sm:top-[166px]"];

function HeroArt() {
  const [start, setStart] = useState(0);
  return (
    <div className="relative mx-auto flex w-full max-w-[420px] flex-col items-center gap-3 text-[#0b1050] sm:block sm:h-[392px] sm:w-[540px] sm:max-w-none sm:shrink-0 xl:[zoom:1.08]">
      <svg aria-hidden viewBox="0 0 540 392" className="absolute inset-0 hidden size-full sm:block" fill="none" strokeWidth="2">
        <g stroke="#60a5fa"><path className="dash" d="M90 140Q90 160 110 160H190" /><path className="dash" d="M248 200V240" /></g>
        <g stroke="#c084fc">{[23, 76, 130, 187].map((y, i) => <path key={y} className="dash" d={`M308 ${105 + i * 18}C336 ${105 + i * 18} 328 ${y} 356 ${y}`} />)}</g>
      </svg>
      <div className="absolute left-[-64px] top-[212px] hidden w-[220px] sm:block"><Building /></div>

      <div className="w-full max-w-[260px] rounded-2xl bg-white/95 p-3 shadow-2xl sm:absolute sm:left-[10px] sm:top-[28px] sm:w-[170px] sm:-rotate-3">
        <h3 className="flex items-center gap-2 text-xs font-extrabold"><User className="size-5 text-blue-700" />Lead Enquiry</h3>
        <p className="mt-2 text-[11px] font-semibold leading-[17px]">Needs 2 BHK for Rent<br />in Mansarovar<br />Budget: ₹15,000 – ₹20,000</p>
      </div>
      <div className="glow grid h-[134px] w-[124px] content-center justify-items-center rounded-3xl border-2 border-violet-300 bg-linear-to-br from-[#4b37e8] to-[#23108f] text-center text-white sm:absolute sm:left-[187px] sm:top-[68px]">
        <House className="size-11" /><p className="mt-2 text-sm font-extrabold leading-5">AI Real Estate<br />Engine</p>
      </div>
      <ul className="contents">
        {actions.map(([label, icon], i) => (
          <li key={label} className={`flex h-11 w-full max-w-[260px] items-center gap-2 rounded-xl bg-white/95 px-3 text-xs font-extrabold shadow-xl sm:absolute sm:left-[356px] sm:w-[172px] ${statusTop[i]}`}>
            {icon}<span className="flex-1">{label}</span><Check className="tick size-5 rounded-full bg-emerald-500 p-1 text-white" strokeWidth={4} style={delay(0.6 + i * 0.6)} />
          </li>
        ))}
      </ul>
      <div className="relative w-full rounded-2xl bg-[#eeeaff] p-3 shadow-2xl sm:absolute sm:left-[130px] sm:top-[236px] sm:w-[358px] sm:px-6">
        <h3 className="text-sm font-extrabold">Matching Properties Found</h3>
        <ul className="mt-2 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <li key={`${start}-${i}`} className="slide rounded-lg bg-white p-1 shadow"><Room tone={(start + i) % 3} /><p className="mt-1 text-[10px] font-extrabold leading-4">2 BHK • Rent<br /><span className="font-semibold">Mansarovar</span></p></li>
          ))}
        </ul>
        {([["Previous property", -1, ChevronLeft, "left-[-6px]"], ["Next property", 1, ChevronRight, "right-[-6px]"]] as const).map(([label, step, Icon, pos]) => (
          <button key={label} type="button" aria-label={label} onClick={() => setStart((s) => (s + step + 3) % 3)} className={`absolute top-1/2 grid size-7 place-items-center rounded-full bg-white text-blue-700 shadow-lg transition hover:scale-110 ${pos}`}><Icon className="size-5" strokeWidth={3} /></button>
        ))}
      </div>
    </div>
  );
}

const perks: [string, string, LucideIcon][] = [
  ["For Real Estate Agencies,", "Builders & Consultants", House], ["Automate End-to-End", "Lead Operations", Zap],
  ["Match the Right Properties", "for the Right Lead", Layers], ["Drive More", "Site Visits & Closures", ChartNoAxesColumn],
];

function Hero() {
  return (
    <section className={`${dark} rounded-b-[32px]`}>
      <div className={`${wrap} flex flex-col items-center gap-8 py-9 lg:flex-row lg:justify-between lg:gap-2`}>
        <Reveal className="w-full lg:max-w-[470px]">
          <p className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-indigo-500/30 px-4 py-2 text-sm font-bold"><House className="size-5" />Use Case • Real Estate</p>
          <h1 className="mt-4 text-[clamp(1.9rem,7vw,2.6rem)] font-extrabold leading-[1.18] tracking-tight">From Property Enquiries<br />to Successful Deals —<br /><span className="bg-linear-to-r from-[#22b8ff] to-[#b455ff] bg-clip-text text-[1.25em] text-transparent">with AI</span></h1>
          <p className="mt-4 max-w-md leading-7 text-indigo-50">Automate lead capture, qualification, property matching and follow-ups — and run your real estate business faster, smarter and more efficiently.</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-bold">
            <Link href="/book-demo" className={`${blue} flex h-11 items-center gap-3 rounded-xl px-7`}>Book a Demo<ArrowRight className="nudge size-4" /></Link>
            <a href="#how-it-works" className="flex h-11 items-center gap-3 rounded-xl border border-white/80 px-6 transition hover:bg-white/10"><Play className="size-4" strokeWidth={3} />See It In Action</a>
          </div>
        </Reveal>
        <HeroArt />
      </div>
      <ul className={`${wrap} grid gap-5 border-t border-white/10 py-6 sm:grid-cols-2 lg:grid-cols-4`}>
        {perks.map(([a, b, Icon]) => (
          <li key={a} className="flex items-center gap-4 border-white/20 text-sm lg:border-l lg:pl-6 lg:first:border-0 lg:first:pl-0"><Icon className="size-9 shrink-0 text-violet-200" /><p>{a}<br />{b}</p></li>
        ))}
      </ul>
    </section>
  );
}

const agents: [string, string, LucideIcon, string, string][] = [
  ["AI Calling Agent", "Automatically call new leads, understand their requirements and capture details.", PhoneCall, "from-[#e9f2ff] to-[#dfeaff] border-blue-100", "bg-blue-100 text-blue-600"],
  ["AI Property Matching Agent", "Find and recommend the best properties (sale / rent) based on the lead’s requirements.", House, "from-[#eafbf0] to-[#dcf8e6] border-green-100", "bg-green-100 text-green-600"],
  ["AI Follow-Up Agent", "Create personalized follow-ups via call, WhatsApp or email and keep leads engaged.", CalendarDays, "from-[#f1ebff] to-[#e9e0ff] border-violet-100", "bg-violet-100 text-violet-600"],
  ["AI Chat Agent", "Answer property queries on your website or WhatsApp, 24/7 and capture new leads.", MessageCircleMore, "from-[#fff3e8] to-[#ffead8] border-orange-100", "bg-orange-100 text-orange-500"],
  ["AI Genie Agent", "Ask anything about leads, follow-ups, property listings and documents (RAG-based).", FileSearch, "from-[#ebefff] to-[#e1e7ff] border-indigo-100", "bg-indigo-100 text-blue-700"],
];

const steps: [string, string, ReactNode][] = [
  ["Capture & Understand", "Get lead enquiries from calls, website, WhatsApp or ads and understand their needs.", <SquarePen key="a" className="size-10 text-blue-600" />],
  ["Match Properties", "Check available listings (sale / rent) and find the best matches using AI.", <Layers key="b" className="size-10 text-violet-600" />],
  ["Follow Up Automatically", "Share matching properties, answer queries and nurture the lead with timely follow-ups.", <WhatsApp key="c" className="size-10" />],
  ["Convert & Manage", "Keep all lead interactions, follow-ups and property interests organized in your CRM.", <Handshake key="d" className="size-10 text-violet-600" />],
];

function Solution() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), 2400);
    return () => clearTimeout(t);
  }, [active]);
  return (
    <>
      <section className={`${wrap} pt-8 text-center`}>
        <Reveal>
          <p className="inline-block rounded-full bg-indigo-100 px-5 py-1.5 text-sm font-extrabold text-[#2b16b0]">The Complete AI Solution for Real Estate</p>
          <h2 className="mt-3 text-[clamp(1.6rem,4.5vw,2.2rem)] font-extrabold tracking-tight">AI Agents for Every Stage of Your <span className={grad}>Real Estate Journey</span></h2>
          <p>A powerful suite of AI agents that work together to convert enquiries into bookings.</p>
        </Reveal>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {agents.map(([title, text, Icon, bg, c], i) => (
            <li key={title}><Reveal d={i * 0.12} className="h-full">
              <article className={`group h-full rounded-2xl border bg-linear-to-b p-4 transition hover:-translate-y-2 ${bg} ${soft}`}>
                <span className={`mx-auto grid size-16 place-items-center rounded-full transition group-hover:scale-110 ${c}`}><Icon className="size-8" /></span>
                <h3 className="mt-3 font-extrabold leading-5">{title}</h3>
                <p className="mt-3 text-sm leading-6">{text}</p>
              </article>
            </Reveal></li>
          ))}
        </ul>
      </section>

      <section id="how-it-works" className={`${wrap} scroll-mt-6 py-8`}>
        <div className="flex items-center justify-center gap-5"><i className="h-0.5 w-12 bg-violet-500" /><h2 className="text-2xl font-extrabold sm:text-3xl">How It Works</h2><i className="h-0.5 w-12 bg-violet-500" /></div>
        <ol className="mt-8 grid gap-x-9 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, text, icon], i) => (
            <li key={title} className="relative" onMouseEnter={() => setActive(i)}>
              <Reveal d={i * 0.15} className="h-full">
                <div className={`relative h-full rounded-2xl border bg-linear-to-b from-white to-[#eeefff] px-4 pb-4 pt-5 text-center transition duration-500 ${active === i ? "-translate-y-2 border-violet-400 shadow-[0_22px_40px_-16px_rgba(91,33,230,.55)]" : `border-indigo-100 ${soft}`}`}>
                  <span className={`absolute -top-3 left-6 grid size-9 place-items-center rounded-full bg-[#4a1fe0] text-sm font-extrabold text-white transition ${active === i ? "scale-125 ring-8 ring-violet-200" : ""}`}>0{i + 1}</span>
                  <div className="flex h-12 items-center justify-center">{icon}</div>
                  <h3 className="mt-2 font-extrabold">{title}</h3>
                  <p className="mt-2 text-[13px] leading-5">{text}</p>
                </div>
              </Reveal>
              {i < 3 && <ArrowRight aria-hidden className="nudge absolute -right-[30px] top-1/2 hidden size-6 text-violet-700 lg:block" strokeWidth={3} />}
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

const impact: [string, string, LucideIcon, string][] = [
  ["3x", "Faster Lead Response", Zap, "text-cyan-300"], ["40%+", "More Site Visits", Users, "text-fuchsia-300"],
  ["50%+", "Higher Conversions", ChartNoAxesColumn, "text-fuchsia-300"], ["100%", "Organized Lead & Property Data", Database, "text-cyan-300"],
];

function Closing() {
  return (
    <section className={`${wrap} space-y-6 pb-10`}>
      <Reveal>
        <div className={`${dark} rounded-3xl px-6 pb-14 pt-6 sm:px-10`}>
          <Waves />
          <div className="relative grid items-center gap-7 text-center sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
            <h2 className="text-3xl font-extrabold leading-tight sm:col-span-2 lg:col-span-1 lg:text-left">Real Business<br /><span className="text-[#19d4ff]">Impact</span></h2>
            {impact.map(([value, label, Icon, c]) => (
              <div key={label} className="border-white/20 lg:border-l lg:px-2"><Icon className={`mx-auto size-10 ${c}`} /><p className="mt-1 text-3xl font-extrabold">{value}</p><p className="text-sm">{label}</p></div>
            ))}
          </div>
        </div>
      </Reveal>
      <Reveal>
        <div className={`flex flex-col gap-6 rounded-3xl border border-violet-200 bg-linear-to-r from-[#f6f5ff] to-[#eceaff] px-6 py-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between ${soft}`}>
          <div className="flex items-center gap-6">
            <svg aria-hidden viewBox="0 0 64 64" className="size-16 shrink-0" fill="none" stroke="#4a1fe0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"><path d="M51 27a23 23 0 1 1-14-14M39 30a11 11 0 1 1-6-7M30 34 48 16M46 7l1 10 10 1 4-5-9-2-1-8Z" /></svg>
            <h2 className="border-violet-400 text-xl font-extrabold leading-snug sm:border-l sm:pl-6 sm:text-2xl">Ready to Grow Your<br />Real Estate Business with AI?</h2>
          </div>
          <ul className="space-y-2 text-sm">
            {["Convert more enquiries into site visits", "Match the right properties for every lead", "Save time and increase deal closures"].map((t) => <li key={t} className="flex items-center gap-3"><Check className="size-5 shrink-0 rounded-full bg-blue-600 p-1 text-white" strokeWidth={4} />{t}</li>)}
          </ul>
          <Link href="/book-demo" className={`${blue} flex w-fit items-center gap-3 whitespace-nowrap rounded-xl px-8 py-3 font-bold transition hover:scale-105`}>Book a Demo<ArrowRight className="nudge size-5" /></Link>
        </div>
      </Reveal>
    </section>
  );
}

export default function RealEstatePage() {
  return (
    <div className={`${font.className} re min-h-screen overflow-x-clip bg-[#f8f8ff] text-[#0b1050]`}>
      <style>{css}</style>
      <div className="bg-white"><Header /></div>
      <main>
        <Hero />
        <Solution />
        <Closing />
      </main>
      <svg aria-hidden viewBox="0 0 1000 50" preserveAspectRatio="none" className="h-10 w-full"><path d="M0 25C150-5 300 55 500 30S850 0 1000 25V50H0Z" fill="#e4e2ff" /></svg>
    </div>
  );
}