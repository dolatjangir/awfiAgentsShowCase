"use client";

import Link from "next/link";
import { useState } from "react";
import { Inter } from "next/font/google";
import {
  ArrowRight, AudioLines, BookOpen, Bot, ChevronDown, ChevronRight, CircleHelp, CirclePlay, CodeXml, Database, FileKey,
  FileText, Headset, Home, KeyRound, Link2, MessageCircle, Phone, Puzzle, Rocket, Search, Settings, Shield,
  SlidersHorizontal, UserPlus, Webhook, Workflow, Zap,
} from "lucide-react";

const inter = Inter({ subsets: ["latin"] });
const NAV = ["Product", "AI Agents", "CRM", "Automation", "Use Cases", "Resources", "Pricing"];
const SIDEBAR = [
  { t: "Documentation Home", icon: Home }, { t: "Get Started", icon: Rocket }, { t: "AI Agents", icon: Bot },
  { t: "CRM", icon: Database }, { t: "Automation", icon: Settings }, { t: "Integrations", icon: Puzzle },
  { t: "API Reference", icon: CodeXml }, { t: "Webhooks", icon: Webhook }, { t: "Security & Compliance", icon: Shield },
  { t: "FAQs", icon: CircleHelp }, { t: "Release Notes", icon: FileText },
];
const STEPS = [
  { t: "Create Account", d: "Set up your AWFI workspace.", icon: UserPlus },
  { t: "Configure", d: "Set up your agents, CRM and channels.", icon: SlidersHorizontal },
  { t: "Integrate", d: "Connect your tools (WhatsApp, telephony, etc.).", icon: Link2 },
  { t: "Go Live", d: "Launch and start automating.", icon: CirclePlay },
];
const SECTIONS = [
  { t: "AI Agents", d: "Set up and customize AI agents (calling, chat, follow-up, etc.).", icon: Bot, c: "text-blue-600" },
  { t: "CRM", d: "Manage leads, contacts, deals and workflows.", icon: Database, c: "text-violet-600" },
  { t: "Automation", d: "Build and manage no-code automation workflows.", icon: Settings, c: "text-violet-600" },
  { t: "Integrations", d: "Connect AWFI with WhatsApp, telephony, n8n and more.", icon: Puzzle, c: "text-violet-600" },
  { t: "API Reference", d: "Use AWFI APIs to build custom integrations and apps.", icon: CodeXml, c: "text-blue-600" },
  { t: "Security & Compliance", d: "Learn about data security, privacy and compliance.", icon: Shield, c: "text-blue-600" },
];
const UPDATES = [
  { v: "v2.8.0", t: "New AI Follow-Up Agent & CRM Enhancements", d: "Dec 18, 2026" },
  { v: "v2.7.0", t: "WhatsApp Integration Improvements", d: "Dec 10, 2026" },
  { v: "v2.6.0", t: "Automation Builder & Workflow Templates", d: "Dec 02, 2026" },
];
const QUICK = [
  { t: "Getting Started", icon: Rocket }, { t: "API Keys", icon: FileKey }, { t: "Webhook Setup", icon: Database },
  { t: "WhatsApp Integration", icon: MessageCircle }, { t: "Telephony & Voice", icon: Phone }, { t: "n8n Workflows", icon: Workflow },
];
const PILLS = [
  { t: "Setup & Configuration", icon: Settings, y: 84, w: 199, from: "M872 150C935 150 900 105 968 105" },
  { t: "API Reference", icon: KeyRound, y: 143, w: 188, from: "M868 176C925 176 915 164 968 164" },
  { t: "Integrations", icon: Puzzle, y: 202, w: 188, from: "M862 202C920 202 915 223 968 223" },
  { t: "Guides & Tutorials", icon: BookOpen, y: 261, w: 196, from: "M854 228C925 228 895 282 969 282" },
];

const wrap = "mx-auto w-full max-w-7xl px-4 sm:px-6";
const btn = "inline-flex items-center justify-center gap-2 rounded-xl font-bold";
const card = "shadow-brand-card rounded-xl border border-indigo-100 bg-white";
const dark = "relative overflow-hidden bg-gradient-to-br from-[#070b3d] via-[#140f62] to-[#3b17a8] text-white";

const Wave = () => (
  <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full" aria-hidden>
    <path d="M0 15C190 100 330 35 520 50S800 85 950 50S1130 20 1200 35V80H0Z" fill="#6d28d9" opacity=".55" />
    <path d="M0 55C220 30 380 85 620 68S960 35 1200 65V80H0Z" fill="#7c3aed" opacity=".5" />
  </svg>
);

function HeroArt() {
  const m = "matrix(1 -.095 -.244 .976 658 96)";
  return (
    <svg viewBox="590 66 585 274" className="w-full" role="img" aria-label="AWFI Docs book linked to setup, API, integration and guide topics">
      <defs>
        <linearGradient id="cv" x2="1" y2="1"><stop stopColor="#7f8cff" /><stop offset=".45" stopColor="#4a3be8" /><stop offset="1" stopColor="#27149a" /></linearGradient>
        <linearGradient id="pg" x2="1" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#a9a6f5" /></linearGradient>
        <radialGradient id="gl"><stop stopColor="#8b3dff" stopOpacity=".9" /><stop offset="1" stopColor="#8b3dff" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="750" cy="200" rx="185" ry="140" fill="url(#gl)" opacity=".45" />
      <ellipse cx="755" cy="306" rx="185" ry="34" fill="url(#gl)" />
      {/* glowing base rings */}
      <ellipse cx="765" cy="296" rx="163" ry="34" fill="none" stroke="#4f7cff" strokeWidth="2.5" />
      <ellipse cx="765" cy="302" rx="140" ry="27" fill="none" stroke="#c084fc" strokeWidth="1.5" opacity=".7" />
      {/* back cover, page block */}
      <path d="M700 104L880 118Q894 120 891 134L866 290Q864 302 850 303L650 322Z" fill="url(#cv)" stroke="#8b7cff" strokeWidth="2" />
      <path d="M848 108L879 122L854 294L812 300Z" fill="url(#pg)" />
      <path d="M612 296L808 286L858 292L846 308L632 318Q608 314 612 296Z" fill="url(#pg)" />
      <path d="M620 304L842 296M628 311L842 302M854 130L830 290M867 134L843 288" stroke="#7d78d8" strokeWidth="1.5" fill="none" />
      <path d="M610 298Q600 322 630 324L848 308" fill="none" stroke="#5b45e8" strokeWidth="9" strokeLinecap="round" />
      {/* front cover */}
      <g transform={m}>
        <rect width="192" height="208" rx="16" fill="url(#cv)" stroke="#b7b0ff" strokeWidth="2.5" />
        <path d="M17 5V203" stroke="#c7d2fe" strokeOpacity=".45" strokeWidth="4" />
        <path d="M67 30L43 50L67 70M123 30L147 50L123 70M106 24L85 76" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <text textAnchor="middle" fill="#fff" fontSize="34" fontWeight="800"><tspan x="100" y="120">AWFI</tspan><tspan x="100" y="155">Docs</tspan></text>
      </g>
      {/* connectors and topic pills */}
      {PILLS.map(({ t, icon: Icon, y, w, from }) => (
        <g key={t}>
          <path d={from} fill="none" stroke="#a855f7" strokeWidth="6" opacity=".25" />
          <path d={from} fill="none" stroke="#c084fc" strokeWidth="1.8" />
          <rect x="968" y={y} width={w} height="43" rx="15" fill="#eef0ff" stroke="#a5b4fc" strokeWidth="1.5" />
          <circle cx="968" cy={y + 21} r="4" fill="#fff" stroke="#a855f7" strokeWidth="2" />
          <Icon x={986} y={y + 9} width={26} height={26} color="#4f32e0" strokeWidth={2.4} />
          <text x="1024" y={y + 26} fontSize="13" fontWeight="800" fill="#0b1248" textLength={w > 190 ? w - 68 : undefined} lengthAdjust="spacingAndGlyphs">{t}</text>
        </g>
      ))}
    </svg>
  );
}

export default function DocumentationPage() {
  const [q, setQ] = useState("");
  const found = SECTIONS.filter((s) => `${s.t} ${s.d}`.toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <main className={`${inter.className} bg-page-backdrop min-h-screen overflow-x-hidden pb-7 text-[#0b1248]`}>
      <header className="bg-white/90">
        <div className={`${wrap} flex h-14 items-center justify-between xl:h-16`}>
          <Link href="/" className="flex items-center gap-1.5">
            <AudioLines className="size-9 text-blue-600" />
            <span className="leading-none"><b className="block text-lg">AWFI</b><small className="text-[10px] font-bold">AI WorksForce</small></span>
          </Link>
          <nav className="hidden gap-[18px] text-xs font-bold lg:flex xl:gap-8 xl:text-sm">
            {NAV.map((n) => <Link key={n} href="#" className={`flex items-center gap-0.5 ${n === "Resources" ? "text-blue-700" : ""}`}>{n}{n !== "CRM" && n !== "Pricing" && <ChevronDown className="size-3" />}</Link>)}
          </nav>
          <div className="flex gap-4 text-xs xl:text-sm">
            <Link href="#" className={`${btn} hidden h-9 border border-indigo-900 px-5 sm:flex`}>Book a Demo</Link>
            <Link href="#" className={`${btn} h-9 bg-blue-600 px-5 text-white`}>Get Started <ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </header>

      <section className={dark}>
        <Wave />
        <div className={`${wrap} relative grid min-h-[300px] items-center gap-4 lg:grid-cols-[1fr_1.1fr]`}>
          <div className="py-8">
            <p className="inline-flex items-center gap-2 rounded-full bg-indigo-700/60 px-3.5 py-1.5 text-xs font-bold"><BookOpen className="size-4" />Resources <ChevronRight className="size-3" /> Documentation</p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight xl:text-5xl">AWFI <span className="text-cyan-400">Documentation</span></h1>
            <p className="mt-3 max-w-[500px] text-sm leading-6 xl:text-base">Everything you need to set up, integrate and get the most out of AWFI — guides, APIs, references and best practices.</p>
            <label className="mt-6 flex h-12 max-w-[495px] items-center gap-3 rounded-full bg-white pl-5 pr-2 text-[#0b1248]">
              <Search className="size-5" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search documentation..." aria-label="Search documentation" className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
              <a href="#sections" aria-label="Show results" className="grid size-8 place-items-center rounded-full bg-blue-600 text-white"><ArrowRight className="size-4" /></a>
            </label>
          </div>
          <HeroArt />
        </div>
      </section>

      <div className={`${wrap} grid items-start gap-5 pt-6 lg:grid-cols-[230px_1fr_260px]`}>
        <nav aria-label="Documentation" className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:block lg:space-y-1.5 lg:self-stretch lg:border-r lg:border-indigo-100 lg:pr-3">
          {SIDEBAR.map(({ t, icon: Icon }, i) => (
            <Link key={t} href="#" className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-bold ${i === 0 ? "bg-violet-100 text-violet-700" : ""}`}>
              <Icon className="size-5 shrink-0" /><span className="flex-1">{t}</span>{i > 0 && <ChevronRight className="size-4" />}
            </Link>
          ))}
        </nav>

        <div className="min-w-0">
          <h2 className="text-3xl font-extrabold">Start with AWFI</h2>
          <p className="mt-1 text-sm">Get up and running quickly with AWFI. Follow the step-by-step guides, explore features and integrate with your existing tools.</p>
          <ol className="mt-5 grid grid-cols-2 gap-5 md:grid-cols-4">
            {STEPS.map(({ t, d, icon: Icon }, i) => (
              <li key={t} className={`${card} relative flex flex-col items-center px-2 py-4 text-center`}>
                <span className="absolute -top-2 left-3 grid size-7 place-items-center rounded-full bg-violet-700 text-xs font-bold text-white">{i + 1}</span>
                <Icon className="size-9 text-violet-600" />
                <h3 className="mt-2 text-sm font-extrabold">{t}</h3>
                <p className="text-xs leading-[18px]">{d}</p>
                {i < 3 && <ArrowRight className="absolute -right-[19px] top-1/2 hidden size-4 text-violet-700 md:block" strokeWidth={3} />}
              </li>
            ))}
          </ol>

          <h2 id="sections" className="my-4 flex items-center justify-center gap-5 text-center text-xl font-extrabold"><span className="h-0.5 w-10 bg-violet-600" />Popular Documentation Sections<span className="h-0.5 w-10 bg-violet-600" /></h2>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {found.map(({ t, d, icon: Icon, c }) => (
              <article key={t} className={`${card} flex flex-col p-4`}>
                <h3 className="flex items-center gap-3 text-sm font-extrabold"><Icon className={`${c} size-9 shrink-0`} />{t}</h3>
                <p className="my-2 flex-1 text-xs leading-[18px]">{d}</p>
                <Link href="#" className="flex items-center gap-2 text-xs font-bold text-blue-700">View Guide <ArrowRight className="size-4" /></Link>
              </article>
            ))}
          </div>
          {!found.length && <p className="py-6 text-center text-sm">No sections match your search.</p>}

          <div className="mb-3 mt-6 flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-3 text-xl font-extrabold"><FileText className="size-6 text-violet-600" />Latest Updates</h2>
            <Link href="#" className="flex items-center gap-2 text-xs font-bold text-violet-700">View All Release Notes <ArrowRight className="size-4" /></Link>
          </div>
          <ul className={`${card} divide-y divide-indigo-100 px-4`}>
            {UPDATES.map((u) => (
              <li key={u.v} className="flex flex-wrap items-center gap-3 py-2.5 text-xs">
                <span className="rounded-lg bg-violet-100 px-3 py-1 font-bold text-violet-700">{u.v}</span><b className="flex-1">{u.t}</b><span>{u.d}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="space-y-5">
          <div className={`${card} p-3`}>
            <h2 className="flex items-center gap-2 px-2 py-2 text-lg font-extrabold"><Zap className="size-6 fill-violet-600 text-violet-600" />Quick Links</h2>
            <ul className="space-y-1">
              {QUICK.map(({ t, icon: Icon }) => (
                <li key={t}><Link href="#" className="flex items-center gap-3 rounded-lg border border-indigo-100 px-3 py-2 text-xs font-bold"><Icon className="size-5 text-blue-600" /><span className="flex-1">{t}</span><ChevronRight className="size-4" /></Link></li>
              ))}
            </ul>
          </div>
          <div className={`${card} p-5`}>
            <h2 className="flex items-center gap-3 text-xl font-extrabold"><Headset className="size-10 text-blue-700" />Need Help?</h2>
            <p className="my-3 text-[13px] leading-5">Can’t find what you’re looking for? Our team is here to help.</p>
            <Link href="#" className={`${btn} bg-brand-gradient h-10 w-full text-xs text-white`}>Contact Support <ArrowRight className="size-4" /></Link>
            <Link href="#" className={`${btn} mt-3 h-10 w-full border border-indigo-200 text-xs`}>View FAQs</Link>
          </div>
        </aside>
      </div>

      <section className={`${wrap} pt-9`}>
        <div className={`${dark} flex min-h-[118px] flex-col items-center gap-6 rounded-2xl p-6 md:flex-row md:px-12`}>
          <Wave />
          <BookOpen className="relative size-16 shrink-0 text-blue-400" strokeWidth={1.5} />
          <h2 className="relative border-l border-white/20 pl-6 text-2xl font-extrabold xl:text-3xl">Build More with <span className="text-cyan-400">AWFI</span></h2>
          <p className="relative flex-1 border-white/20 text-sm leading-5 md:border-l md:pl-7">Explore detailed guides, API docs and integration tutorials to unlock the full power of AWFI.</p>
          <Link href="#" className={`${btn} relative h-10 shrink-0 bg-white px-7 text-xs text-[#0b1248]`}>Book a Demo <ArrowRight className="size-4" /></Link>
        </div>
      </section>
    </main>
  );
}