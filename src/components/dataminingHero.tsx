"use client";

import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { CSSProperties } from "react";
import { ArrowRight, Calendar, ChevronDown, CircleCheck, Database, Layers, LucideIcon, Play, Search, Users } from "lucide-react";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

const css = `
@keyframes hs-up{from{opacity:0;translate:0 18px}}
@keyframes hs-dash{to{stroke-dashoffset:-28}}
@keyframes hs-float{50%{translate:0 -8px}}
@keyframes hs-nudge{50%{translate:6px 0}}
.hs-up{animation:hs-up .7s var(--d,0s) both}
.hs-dash{stroke-dasharray:8 6;animation:hs-dash 1.2s linear infinite}
.hs-float{animation:hs-float 5s var(--d,0s) ease-in-out infinite}
.hs-nudge{animation:hs-nudge 1.4s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.hs *{animation:none!important}}
`;

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
// x, y, width from the 1772px design, converted to container units
const pos = (x: number, y: number, w: number) =>
  ({ "--x": `${x / 17.72}cqw`, "--y": `${(y - 100) / 17.72}cqw`, "--w": `${w / 17.72}cqw` }) as CSSProperties;

const Facebook = <span className="text-[2.6em] font-extrabold leading-none translate-y-1">f</span>;
const LinkedIn = <span className="text-[1.9em] font-extrabold leading-none">in</span>;
const Instagram = (
  <svg viewBox="0 0 24 24" className="size-3/4" fill="none" stroke="white" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5.5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.2" cy="6.8" r=".7" /></svg>
);
const Reddit = (
  <svg viewBox="0 0 24 24" className="size-4/5" fill="white"><ellipse cx="12" cy="15" rx="8" ry="5.8" /><circle cx="4.8" cy="12" r="2" /><circle cx="19.2" cy="12" r="2" /><circle cx="17.5" cy="4.8" r="1.6" /><path d="M12 10l1.2-6 4 .9" fill="none" stroke="white" /><g fill="#ff4500"><circle cx="9" cy="14" r="1.4" /><circle cx="15" cy="14" r="1.4" /></g><path d="M8.800 17.500q3.200 2 6.400 0" fill="none" stroke="#ff4500" /></svg>
);

const socials = [
  { name: "Facebook", lines: ["Groups, Posts", "& Members"], icon: Facebook, bg: "bg-[#1673ea]", x: 27, y: 222, w: 240 },
  { name: "Instagram", lines: ["Hashtags &", "Public Data"], icon: Instagram, bg: "bg-linear-to-tr from-[#ffb12a] via-[#ee1d75] to-[#7b2ff7]", x: 62, y: 406, w: 245 },
  { name: "LinkedIn", lines: ["Jobs, Posts &", "Professionals"], icon: LinkedIn, bg: "bg-[#0a66c2]", x: 1504, y: 222, w: 240 },
  { name: "Reddit", lines: ["Topics, Posts", "& Communities"], icon: Reddit, bg: "bg-[#ff4500] !rounded-full", x: 1464, y: 406, w: 245 },
];

const paths = [
  ["M268 285C345 285 355 315 385 385S445 497 580 497", "#4f7df9", 268, 285],
  ["M309 469C390 469 400 470 432 494S500 514 580 514", "#ec4899", 309, 469],
  ["M1501 285C1425 285 1415 320 1385 390S1320 497 1192 497", "#5b6ef7", 1501, 285],
  ["M1461 469C1385 469 1375 470 1343 494S1275 514 1192 514", "#fb7a35", 1461, 469],
] as const;

const steps: [string, string, LucideIcon, string, string][] = [
  ["Select Platform", "Choose Facebook, Instagram, LinkedIn or Reddit and set your search criteria.", Layers, "bg-[#e3ecff] text-[#1560f0]", "bg-[#1560f0]"],
  ["Scrap & Save", "Click “Scrap New Data” to fetch fresh data and save it in your database.", Database, "bg-[#ece6ff] text-[#7a3cf0]", "bg-[#7a3cf0]"],
  ["Review Data", "Click “Fetch All Data” to view all scraped records, filter and select the best leads.", Search, "bg-[#dcf7ec] text-[#0fae6e]", "bg-[#0fae6e]"],
  ["Add to CRM", "Select genuine leads and push them to your CRM (External Leads).", Users, "bg-[#ffece0] text-[#f5701b]", "bg-[#f5701b]"],
];

const nav = ["Product", "AI Agents", "CRM", "Automation", "Solutions", "Resources", "Pricing"];
const btn = "flex h-14 whitespace-nowrap items-center justify-center gap-3 rounded-2xl px-6 font-bold transition hover:-translate-y-0.5 lg:h-[4.06cqw] lg:text-[max(14px,1.19cqw)]";
const blue = "bg-linear-to-r from-[#0a84ff] to-[#1a3fe0] text-white shadow-[0_12px_28px_-8px_rgba(26,63,224,.55)]";

export default function HeroSection({ showNav = true }: { showNav?: boolean }) {
  return (
    <section className={`${font.className} hs relative overflow-hidden bg-white text-[#0a0f3d]`}
      style={{ backgroundImage: "radial-gradient(ellipse 38% 55% at 0% 62%,#cfe0ff,transparent),radial-gradient(ellipse 40% 65% at 100% 55%,#e4d9ff,transparent),linear-gradient(180deg,#fff 65%,#eef1ff)" }}>
      <style>{css}</style>
      {/* background waves */}
      {["left-0", "right-0 -scale-x-100"].map((side) => (
        <svg key={side} aria-hidden className={`pointer-events-none absolute top-[35%] h-[55%] w-[35%] ${side}`} viewBox="0 0 600 400" preserveAspectRatio="none" fill="none" stroke="#8ea6ff" strokeOpacity=".22">
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 ${40 + i * 14}C160 ${90 + i * 16} 260 ${330 + i * 8} 600 ${260 + i * 12}`} />)}
        </svg>
      ))}

      <div className="@container relative mx-auto max-w-[1772px]">
        {showNav && (
          <header className="relative flex items-center justify-between gap-3 px-4 py-3 lg:h-[5.64cqw] lg:px-[3.7cqw] lg:py-0 lg:text-[max(12px,1.08cqw)]">
            <Link href="/" className="flex items-center gap-3">
              <svg viewBox="0 0 62 58" className="h-10 lg:h-[3.2cqw]" stroke="#0a6cff" strokeWidth="6" strokeLinecap="round"><path d="M3 27v10M13 18v26M24 24v16M35 3v52M46 14v30M58 22v14" /></svg>
              <span className="leading-tight"><b className="block text-[1.6em] font-extrabold">AWFI</b><span className="font-bold">AI WorksForce</span></span>
            </Link>
            <nav aria-label="Main" className="hidden items-center gap-[2.2cqw] font-semibold lg:flex">
              {nav.map((n) => (
                <Link key={n} href={`/${n.toLowerCase().replace(" ", "-")}`} className="flex items-center gap-1 whitespace-nowrap hover:text-blue-600">{n}{n !== "CRM" && n !== "Pricing" && <ChevronDown className="size-[1em]" />}</Link>
              ))}
            </nav>
            <div className="flex gap-[1cqw] font-bold">
              <Link href="/book-demo" className="hidden whitespace-nowrap rounded-xl border border-slate-200 bg-white px-[1.4cqw] py-[.9cqw] shadow-sm sm:block">Book a Demo</Link>
              <Link href="/get-started" className={`${blue} flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 lg:px-[1.3cqw] lg:py-[.9cqw]`}>Get Started <ArrowRight className="size-[1.2em]" /></Link>
            </div>
          </header>
        )}

        <div className="relative flex flex-col items-center px-4 pb-8 pt-4 text-center lg:px-0 lg:pb-[2cqw] lg:pt-[1cqw]">
          <svg aria-hidden className="pointer-events-none absolute inset-x-0 top-0 hidden w-full lg:block" viewBox="0 100 1772 540" fill="none">
            {paths.map(([p, c, x, y]) => (
              <g key={p}><path d={p} stroke={c} strokeWidth="2.5" strokeOpacity=".6" className="hs-dash" /><circle cx={x} cy={y} r="8" fill={c} /></g>
            ))}
            <path d="M495 147H696" stroke="#1673ea" strokeOpacity=".5" strokeWidth="2" /><path d="M1071 147H1275" stroke="#8b5cf6" strokeOpacity=".5" strokeWidth="2" />
            <circle cx="696" cy="147" r="6" fill="#1673ea" /><circle cx="1071" cy="147" r="6" fill="#8b5cf6" />
          </svg>

          <p className="hs-up flex items-center gap-3 rounded-full border border-indigo-100 bg-linear-to-r from-[#e6eeff] to-[#eee6ff] px-6 py-3 font-bold text-[#3b2fe0] lg:h-[3.33cqw] lg:text-[max(14px,1.2cqw)]"><Database className="size-[1.5em] text-[#1560f0]" />AI Data Mining Agent</p>

          <h1 className="hs-up mt-4 text-[clamp(2rem,8vw,3.5rem)] font-extrabold leading-[1.1] tracking-[-0.025em] lg:mt-[1.07cqw] lg:text-[3.8cqw]" style={delay(0.1)}>
            <span className="lg:block lg:whitespace-nowrap">Extract Real Leads & Business Data </span>
            <span className="bg-linear-to-r from-[#0a62ff] via-[#2f4bf5] to-[#8b3cf6] bg-clip-text text-transparent lg:block lg:whitespace-nowrap">from Social Media with AI</span>
          </h1>

          <p className="hs-up mt-4 max-w-xl text-[#3a4168] lg:mt-[.9cqw] lg:max-w-none lg:text-[max(14px,1.37cqw)] lg:leading-[1.4]" style={delay(0.2)}>
            Scrap, collect and organize valuable leads from Facebook, Instagram, LinkedIn <br className="hidden lg:block" />and Reddit — save them in your database and push the best leads to your CRM.
          </p>

          <div className="hs-up mt-7 flex w-full flex-col justify-center gap-4 sm:flex-row lg:mt-[2cqw] lg:gap-[1.2cqw]" style={delay(0.3)}>
            <Link href="/book-demo" className={`${btn} ${blue} lg:w-[18.34cqw]`}><Calendar className="size-[1.3em]" />Book a Live Demo<ArrowRight className="hs-nudge size-[1.3em]" /></Link>
            <Link href="#how-it-works" className={`${btn} border border-indigo-200 bg-white shadow-lg shadow-indigo-100 lg:w-[15.63cqw]`}><Play className="size-[1.3em] text-blue-600" strokeWidth={2.5} />See How It Works</Link>
          </div>

          <ul className="hs-up mt-7 flex flex-wrap justify-center gap-x-6 gap-y-3 font-medium text-[#1d2450] lg:mt-[2.3cqw] lg:gap-0 lg:text-[max(13px,1.08cqw)]" style={delay(0.4)}>
            {["Multi-Platform Scraping", "Auto Save to Database", "Review & Filter Leads", "Add to CRM (External Leads)"].map((t) => (
              <li key={t} className="flex items-center gap-2 border-slate-200 lg:border-l lg:px-[1.45cqw] lg:first:border-0"><CircleCheck className="size-[1.4em] text-emerald-500" />{t}</li>
            ))}
          </ul>

          <ul className="mt-8 grid w-full grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:contents">
            {socials.map((s, i) => (
              <li key={s.name} style={{ ...pos(s.x, s.y, s.w), ...delay(0.3 + i * 0.15) }} className="hs-up lg:absolute lg:left-(--x) lg:top-(--y) lg:w-(--w)">
                <div className="hs-float flex items-center gap-3 rounded-3xl bg-white/90 p-4 text-left shadow-[0_14px_40px_-10px_rgba(60,70,180,.22)] lg:h-[7.2cqw] lg:gap-[1cqw] lg:rounded-[1.6cqw] lg:px-[1.1cqw] lg:py-0" style={delay(i * 0.7)}>
                  <span className={`grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl text-base text-white lg:size-[3.95cqw] lg:text-[1.15cqw] ${s.bg}`}>{s.icon}</span>
                  <div>
                    <h3 className="font-bold lg:text-[max(13px,1.24cqw)]">{s.name}</h3>
                    <p className="whitespace-nowrap text-[13px] text-[#3a4168] lg:text-[max(11px,.95cqw)] lg:leading-[1.35]">{s.lines[0]}<br />{s.lines[1]}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div id="how-it-works" className="relative px-4 pb-8 lg:pt-[1.3cqw] lg:px-[2.26cqw] lg:pb-[2cqw]">
          <h2 className={`${blue} absolute -top-5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full !bg-linear-to-r !from-[#0a72ff] !to-[#6a2ee8] px-8 py-2 font-bold lg:top-0 lg:text-[max(13px,1.13cqw)]`}>How It Works</h2>
          <ol className="grid gap-6 rounded-3xl border border-indigo-50 bg-white/90 p-5 pt-9 shadow-[0_18px_50px_-18px_rgba(60,70,180,.25)] sm:grid-cols-2 lg:flex lg:min-h-[10.6cqw] lg:items-center lg:gap-0 lg:px-[1.6cqw] lg:py-[1.6cqw]">
            {steps.map(([title, text, Icon, tile, dot], i) => (
              <li key={title} className="hs-up flex items-center gap-4 lg:flex-1 lg:gap-[1cqw]" style={delay(0.5 + i * 0.2)}>
                <span className={`grid size-16 shrink-0 place-items-center rounded-2xl lg:size-[5.4cqw] ${tile}`}><Icon className="size-1/2" strokeWidth={2.2} /></span>
                <div className="flex-1 text-left">
                  <h3 className="flex items-center gap-2 font-bold lg:text-[max(13px,1.13cqw)]"><span className={`grid size-[1.5em] place-items-center rounded-full text-[.85em] text-white ${dot}`}>{i + 1}</span>{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3a4168] lg:text-[max(12px,.88cqw)]">{text}</p>
                </div>
                {i < 3 && (
                  <svg aria-hidden viewBox="0 0 64 24" className="hs-nudge hidden w-[3cqw] shrink-0 lg:mr-[.6cqw] lg:block" fill="none" stroke="#6a45f0" strokeWidth="3"><path d="M2 12H58" strokeDasharray="10 6" /><path d="M48 3l12 9-12 9" /></svg>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}