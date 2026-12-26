"use client";

import Link from "next/link";
import { useState } from "react";
import { Inter } from "next/font/google";
import {
  ArrowRight, AudioLines, BarChart3, CalendarCheck, CalendarDays, ChevronDown, ChevronRight, Database, FileText, Filter,
  Home, Layers, LayoutGrid, Mail, Megaphone, Menu, MessageCircle, Phone, RefreshCw, Search, Settings, ShieldCheck,
  Sparkle, Target, UserSearch, UsersRound, X,
} from "lucide-react";

const inter = Inter({ subsets: ["latin"] });
const NAV = ["Product", "AI Agents", "CRM", "Automation", "Use Cases", "Resources", "Pricing"];
const LG = "Lead Generation", SO = "Sales & Outreach", CE = "Customer Engagement", CI = "CRM & Intelligence", OP = "Operations";
const CATEGORIES = [
  { t: LG, icon: Target, tag: "bg-blue-100 text-blue-800" },
  { t: SO, icon: Megaphone, tag: "bg-indigo-100 text-indigo-700" },
  { t: CE, icon: UsersRound, tag: "bg-violet-100 text-violet-800" },
  { t: CI, icon: Database, tag: "bg-green-100 text-green-800" },
  { t: OP, icon: Settings, tag: "bg-purple-100 text-purple-800" },
];
const CAPS = ["Research & data", "Qualification", "Calling", "Follow-up", "Messaging", "Analysis"];

const purple = "bg-violet-100 text-violet-600", blue = "bg-blue-100 text-blue-600", green = "bg-green-100 text-green-600", pink = "bg-pink-100 text-pink-500";
const AGENTS = [
  { n: "Data Mining", d: "Research and collect prospect data.", cat: LG, caps: ["Research & data"], icon: Database, c: purple },
  { n: "Lead Qualification", d: "Analyze leads and classify hot, warm or cold.", cat: LG, caps: ["Qualification", "Analysis"], icon: UserSearch, c: green },
  { n: "AI Script", d: "Create tailored sales and calling scripts.", cat: SO, caps: ["Calling", "Messaging"], icon: FileText, c: purple },
  { n: "AI Calling", d: "Handle inbound and outbound conversations.", cat: CE, caps: ["Calling", "Qualification"], icon: Phone, c: blue },
  { n: "AI Follow-up", d: "Turn call responses into saved follow-ups.", cat: CE, caps: ["Follow-up"], icon: CalendarCheck, c: purple },
  { n: "AI Genie", d: "Ask questions across CRM leads, follow-ups and documents.", cat: CI, caps: ["Research & data", "Analysis"], icon: Sparkle, c: pink },
  { n: "Appointment Booking", d: "Coordinate and confirm meeting slots.", cat: CE, caps: ["Follow-up"], icon: CalendarDays, c: blue },
  { n: "Email Outreach", d: "Send personalized email sequences.", cat: SO, caps: ["Messaging", "Follow-up"], icon: Mail, c: purple },
  { n: "WhatsApp Concierge", d: "Respond to customer questions on WhatsApp.", cat: CE, caps: ["Messaging"], icon: MessageCircle, c: green },
  { n: "CRM Hygiene", d: "Enrich, organize and deduplicate CRM records.", cat: CI, caps: ["Research & data"], icon: Database, c: purple },
  { n: "Proposal & Quote", d: "Prepare tailored proposals and quotes.", cat: SO, caps: ["Messaging"], icon: FileText, c: blue },
  { n: "Deal Intelligence", d: "Analyze pipeline health and deal risk.", cat: CI, caps: ["Analysis"], icon: BarChart3, c: purple },
  { n: "Account Expansion", d: "Identify upsell and cross-sell opportunities.", cat: SO, caps: ["Analysis"], icon: Target, c: green },
  { n: "Onboarding", d: "Guide new customers through setup.", cat: OP, caps: ["Messaging", "Follow-up"], icon: Layers, c: blue },
  { n: "Compliance & QA", d: "Review conversations for quality and policy fit.", cat: OP, caps: ["Analysis"], icon: ShieldCheck, c: purple },
  { n: "Reactivation", d: "Re-engage inactive leads with timely offers.", cat: SO, caps: ["Follow-up", "Messaging"], icon: RefreshCw, c: pink },
];

const wrap = "mx-auto w-full max-w-7xl px-4 sm:px-6";
const btn = "inline-flex items-center justify-center gap-2 rounded-xl font-bold";
const card = "shadow-brand-card rounded-2xl border border-indigo-100 bg-white";
const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

function Group({ title, options, selected, onChange }: { title: string; options: string[]; selected: string[]; onChange: (v: string[]) => void }) {
  return (
    <details open className="group border-t border-indigo-100 py-4">
      <summary className="flex cursor-pointer list-none items-center justify-between font-extrabold">{title}<ChevronDown className="size-4 transition group-open:rotate-180" /></summary>
      <div className="mt-3 space-y-3">
        {options.map((o) => (
          <label key={o} className="flex cursor-pointer items-center gap-3 text-[13px]">
            <input type="checkbox" checked={selected.includes(o)} onChange={() => onChange(toggle(selected, o))} className="size-4 accent-violet-600" />{o}
          </label>
        ))}
      </div>
    </details>
  );
}

const Lines = ({ className }: { className: string }) => (
  <svg viewBox="0 0 300 160" fill="none" stroke="#8b7cf6" strokeWidth=".7" opacity=".35" className={`pointer-events-none absolute hidden w-72 md:block ${className}`} aria-hidden>
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 ${40 + i * 8}C70 ${-20 + i * 9} 150 ${150 + i * 2} 300 ${10 + i * 6}`} />)}
  </svg>
);

export default function AgentsPage() {
  const [q, setQ] = useState("");
  const [cats, setCats] = useState<string[]>([]);
  const [caps, setCaps] = useState<string[]>([]);
  const [sort, setSort] = useState("relevant");
  const [menu, setMenu] = useState(false);
  const [filters, setFilters] = useState(false);

  const query = q.trim().toLowerCase();
  const list = AGENTS.filter((a) =>
    (!cats.length || cats.includes(a.cat)) &&
    (!caps.length || a.caps.some((c) => caps.includes(c))) &&
    `${a.n} agent ${a.d} ${a.cat} ${a.caps.join(" ")}`.toLowerCase().includes(query));
  if (sort !== "relevant") list.sort((a, b) => (sort === "az" ? 1 : -1) * a.n.localeCompare(b.n));
  const filtered = Boolean(query || cats.length || caps.length);
  const clear = () => { setQ(""); setCats([]); setCaps([]); };

  return (
    <main className={`${inter.className} bg-page-backdrop min-h-screen overflow-x-hidden pb-6 text-[#0b1248]`}>
      <header className="bg-white/90">
        <div className={`${wrap} flex h-14 items-center justify-between xl:h-16`}>
          <Link href="/" className="flex items-center gap-1.5">
            <AudioLines className="size-9 text-blue-600" />
            <span className="leading-none"><b className="block text-lg">AWFI</b><small className="text-[10px] font-bold">AI WorksForce</small></span>
          </Link>
          <nav className="hidden gap-[18px] text-xs font-bold lg:flex xl:gap-8 xl:text-sm">
            {NAV.map((n) => <Link key={n} href="#" className={`flex items-center gap-0.5 ${n === "AI Agents" ? "text-blue-700" : ""}`}>{n}{n !== "CRM" && n !== "Pricing" && <ChevronDown className="size-3" />}</Link>)}
          </nav>
          <div className="flex items-center gap-3 text-xs xl:text-sm">
            <Link href="#" className={`${btn} hidden h-9 border border-indigo-900 px-5 md:flex`}>Book a Demo</Link>
            <Link href="#" className={`${btn} h-9 bg-blue-600 px-4 text-white`}>Get Started <ArrowRight className="size-4" /></Link>
            <button onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu} className="lg:hidden">{menu ? <X /> : <Menu />}</button>
          </div>
        </div>
        {menu && (
          <nav className={`${wrap} grid gap-3 pb-4 text-sm font-bold lg:hidden`}>
            {[...NAV, "Book a Demo"].map((n) => <Link key={n} href="#">{n}</Link>)}
          </nav>
        )}
      </header>

      <section className="relative pt-3">
        <Lines className="left-0 top-16" />
        <Lines className="right-0 top-6 -scale-x-100" />
        <div className={`${wrap} relative`}>
          <p className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-1.5 text-xs font-bold"><Home className="size-4 text-violet-600" />AI Agents <ChevronRight className="size-3" /><span className="text-indigo-700">Explore All Agents</span></p>
          <div className="text-center">
            <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl xl:text-5xl">Meet the AI Agents That<br />Move <span className="text-brand-gradient">Work Forward</span></h1>
            <p className="mx-auto mt-3 max-w-[540px] text-sm leading-6 sm:text-base">Explore purpose-built agents for lead generation, qualification, customer engagement and business operations.</p>
          </div>
          <label className={`${card} mx-auto mt-4 flex h-12 max-w-3xl items-center gap-3 px-4`}>
            <Search className="size-5 shrink-0 text-indigo-800" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search agents by name, task or capability..." aria-label="Search agents" className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
            <span className="hidden shrink-0 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold sm:block">{AGENTS.length} AI agents</span>
          </label>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-3 xl:justify-between">
            {[{ t: "All Agents", icon: LayoutGrid }, ...CATEGORIES].map(({ t, icon: Icon }, i) => {
              const on = i === 0 ? !cats.length : cats.length === 1 && cats[0] === t;
              return (
                <button key={t} onClick={() => setCats(i === 0 ? [] : [t])} aria-pressed={on} className={`${btn} shadow-brand-card h-11 shrink-0 rounded-full border px-4 text-xs xl:px-6 ${on ? "bg-brand-gradient border-transparent text-white" : "border-indigo-200 bg-white"}`}>
                  <Icon className={`size-5 ${on ? "" : "text-violet-600"}`} />{t}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className={`${wrap} grid items-start gap-5 pt-2 lg:grid-cols-[230px_1fr]`}>
        <aside className={`${card} px-5 pb-4 pt-4`}>
          <button onClick={() => setFilters(!filters)} aria-expanded={filters} className="flex w-full items-center gap-3 text-base font-extrabold lg:pointer-events-none">
            <Filter className="size-5 text-violet-600" /><span className="flex-1 text-left">Filter agents</span><ChevronDown className={`size-4 lg:hidden ${filters ? "rotate-180" : ""}`} />
          </button>
          <div className={`${filters ? "block" : "hidden"} mt-4 lg:block`}>
            <Group title="Category" options={CATEGORIES.map((c) => c.t)} selected={cats} onChange={setCats} />
            <Group title="Capability" options={CAPS} selected={caps} onChange={setCaps} />
            <button onClick={clear} className="flex w-full items-center gap-3 border-t border-indigo-100 pt-4 text-[13px] font-bold text-blue-700 underline"><RefreshCw className="size-4" />Clear filters</button>
          </div>
        </aside>

        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-extrabold xl:text-2xl" aria-live="polite">{filtered ? `${list.length} of ${AGENTS.length}` : `All ${AGENTS.length}`} AI Agents</h2>
            <label className="flex items-center gap-3 text-xs font-bold">Sort by:
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-9 rounded-xl border border-indigo-200 bg-white px-3">
                <option value="relevant">Most relevant</option><option value="az">Name: A–Z</option><option value="za">Name: Z–A</option>
              </select>
            </label>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {list.map(({ n, d, cat, icon: Icon, c }) => (
              <li key={n} className={`${card} flex items-start gap-3 p-3 transition hover:-translate-y-0.5`}>
                <span className={`${c} grid size-14 shrink-0 place-items-center rounded-2xl`}><Icon className="size-8" /></span>
                <div className="flex h-full min-w-0 flex-col items-start">
                  <h3 className="text-sm font-extrabold">{n} Agent</h3>
                  <p className="mb-2 mt-1 flex-1 text-xs leading-4">{d}</p>
                  <span className={`${CATEGORIES.find((x) => x.t === cat)!.tag} rounded-full px-3 py-0.5 text-[11px] font-bold`}>{cat}</span>
                  <Link href="#" aria-label={`Explore ${n} Agent`} className="mt-2 flex items-center gap-2 text-xs font-bold text-blue-700">Explore agent <ArrowRight className="size-4" /></Link>
                </div>
              </li>
            ))}
          </ul>
          {!list.length && <p className="py-12 text-center text-sm">No agents match. <button onClick={clear} className="font-bold text-blue-700">Clear filters</button></p>}
        </div>
      </section>

      <section className={`${wrap} pt-6`}>
        <div className="flex flex-col items-center gap-5 rounded-2xl border border-indigo-100 bg-[var(--bg-lavender-tint)] p-5 text-center md:flex-row md:px-12 md:text-left">
          <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-violet-200/60"><Target className="size-11 text-violet-600" /></span>
          <div className="flex-1 border-indigo-300 md:border-l md:pl-6">
            <h2 className="text-xl font-extrabold xl:text-2xl">Not sure which agent you need?</h2>
            <p className="mt-1 text-sm">Tell us your workflow and we’ll help you find the right fit.</p>
          </div>
          <Link href="/contact" className={`${btn} shadow-brand-btn h-11 shrink-0 bg-blue-600 px-6 text-sm text-white`}>Book a Consultation <ArrowRight className="size-4" /></Link>
        </div>
      </section>

      <section className={`${wrap} pt-6`}>
        <div className="relative flex flex-col items-center gap-5 overflow-hidden rounded-2xl bg-gradient-to-br from-[#070b3d] via-[#140f62] to-[#3b17a8] p-6 text-center text-white md:min-h-[125px] md:flex-row md:px-8 md:text-left">
          <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full" aria-hidden><path d="M0 15C190 100 330 35 520 50S800 85 950 50S1130 20 1200 35V80H0Z" fill="#7c3aed" opacity=".6" /></svg>
          <AudioLines className="relative size-14 shrink-0 text-blue-400" />
          <h2 className="relative border-white/20 text-xl font-extrabold md:border-l md:pl-6 xl:text-2xl">Build a smarter workflow with AWFI</h2>
          <p className="relative flex-1 border-white/20 text-sm leading-5 md:border-l md:pl-6">Deploy the right AI agents, automate your operations and drive real business growth.</p>
          <Link href="/contact" className={`${btn} relative h-10 shrink-0 bg-white px-6 text-xs text-[#0b1248]`}>Book a Demo <ArrowRight className="size-4" /></Link>
        </div>
      </section>
    </main>
  );
}