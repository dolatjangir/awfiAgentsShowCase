"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowRight, AudioLines, ArrowLeft,
  Maximize2,
  Minimize2,

  X,
   Bot, Calendar, CheckCircle2, ChevronDown, Contact, Database, Download, FileText, Filter, Home, Info, Layers, Link2, MessageSquare, MoreVertical, Play, Search, Settings, ThumbsUp, UserRound, Users, Workflow, Zap, type LucideIcon } from "lucide-react";
import SocialMiningAgentWorkspace from "@/components/MiningAgentWorkspace";

type Platform = "Facebook" | "Instagram" | "LinkedIn" | "Reddit";
type Status = "New" | "Reviewed" | "Archived";
type Row = { id: number; platform: Platform; name: string; post: string; likes: number; comments: number; date: string; status: Status };

const platforms: Platform[] = ["Facebook", "Instagram", "LinkedIn", "Reddit"];
const seed: [string, string, number, number, string, Status][] = [
  ["Rohit Sharma", "Looking for digital marketing interns in Jaipur.", 56, 12, "Dec 20, 2026", "New"],
  ["Priya Mehta", "Any good real estate projects in the area?", 34, 8, "Dec 20, 2026", "New"],
  ["Amit Verma", "Hiring Business Analyst (Fresher) – Apply Now!", 102, 27, "Dec 19, 2026", "Reviewed"],
  ["Neha Singh", "Need a UI/UX designer for a short project.", 41, 9, "Dec 19, 2026", "Reviewed"],
  ["Kunal Bansal", "Any vendor for bulk printing?", 18, 4, "Dec 18, 2026", "Archived"],
];
const initialRows: Row[] = platforms.flatMap((platform, p) =>
  seed.map(([name, post, likes, comments, date, status], i) => ({ id: p * 100 + i + 1, platform, name, post, likes, comments, date, status })),
);

const config: Record<Platform, { color: string; mark: string; about: string; card: string; fields: [string, string][] }> = {
  Facebook: { color: "bg-[#1877f2]", mark: "f", about: "Extract leads, members or posts from any Facebook Group.", card: "Scrap data from Facebook Groups, posts and discussions using group link, limit and days.", fields: [["Facebook Group URL", "https://www.facebook.com/groups/xxxxxxxx"]] },
  Instagram: { color: "bg-gradient-to-tr from-amber-400 via-pink-600 to-purple-600", mark: "◎", about: "Extract public data using hashtags.", card: "Extract public data using hashtags with custom limit and days.", fields: [["Hashtag", "#realestatejaipur"]] },
  LinkedIn: { color: "bg-[#0a66c2]", mark: "in", about: "Find professional leads by job title and location.", card: "Get professional leads using job title, location, limit and advanced filters (JSON input).", fields: [["Job Title", "Marketing Manager"], ["Location", "Jaipur"], ["Filters (JSON)", "{}"]] },
  Reddit: { color: "bg-[#ff4500]", mark: "r/", about: "Find relevant discussions with a custom prompt.", card: "Use a custom prompt to find relevant discussions, users and opportunities from Reddit.", fields: [["Custom Prompt", "People looking for a printing vendor"]] },
};

const nav: Record<string, string[]> = { Product: ["AI Calling Agent", "Data Mining Agent"], Solutions: ["Lead Generation", "Sales Automation"], Industries: ["Real Estate", "Education"], Resources: ["Blog", "Help Center"] };
const slug = (s: string) => "/" + s.toLowerCase().replaceAll(" ", "-");

const features: [LucideIcon, string, string][] = [
  [Zap, "Multi-Platform Data Scraping", "lg:left-6 lg:top-[15%]"],
  [Filter, "Targeted & Filtered Data", "lg:left-6 lg:top-[55%]"],
  [Database, "Auto Save in Database", "lg:right-6 lg:top-[15%]"],
  [Contact, "Add Qualified Data to CRM (External Leads)", "lg:right-6 lg:top-[55%]"],
];
const steps: [LucideIcon, string, string][] = [
  [Link2, "1. Select Platform", "Choose Facebook, Instagram, LinkedIn or Reddit."],
  [Settings, "2. Set Inputs", "Add keyword, group link, hashtag, job title, location, limit and days."],
  [Database, "3. Scrap & Store", "Fetch fresh data with AI and save it securely in your database."],
  [Users, "4. Review & Add to CRM", "View, filter and select real data to add in your CRM (External Leads)."],
];
const menu: [LucideIcon, string][] = [[Home, "Dashboard"], [Bot, "AI Agents"], [Database, "Data Mining Agent"], [UserRound, "Leads"], [Users, "External Leads"], [Contact, "CRM"], [Workflow, "Automation"], [FileText, "Reports"], [Settings, "Settings"]];

const card = "rounded-xl border border-(--border-lavender) bg-(--bg-surface-glass) shadow-brand-card";
const field = "w-full rounded-lg border border-(--border-lavender) bg-(--bg-surface) px-3 py-2 text-xs outline-none focus:border-(--brand-blue)";
const badge: Record<Status, string> = { New: "bg-(--tint-blue-bg) text-(--tint-blue-fg)", Reviewed: "bg-(--tint-green-bg) text-(--tint-green-fg)", Archived: "bg-(--border-subtle) text-(--text-secondary)" };

function Brand({ name }: { name: Platform }) {
  return <span aria-hidden className={`grid size-8 shrink-0 place-items-center rounded-lg text-lg font-black text-white ${config[name].color}`}>{config[name].mark}</span>;
}

export default function DataMiningAgentPage() {
  const [open, setOpen] = useState("");
  const [configureOpen, setConfigureOpen] = useState(false);
const [workspaceOpen, setWorkspaceOpen] = useState(true);
const [expanded, setExpanded] = useState(false);
const [groupUrls, setGroupUrls] = useState("");
const [recordLimit, setRecordLimit] = useState(500);
const [daysLimit, setDaysLimit] = useState(30);
  const [tab, setTab] = useState<Platform>("Facebook");
  const [rows, setRows] = useState(initialRows);
  const [selected, setSelected] = useState<number[]>([1, 2]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status | "All">("All");
  const [showFilters, setShowFilters] = useState(false);
  const [rowMenu, setRowMenu] = useState(0);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  const mine = rows.filter((r) => r.platform === tab);
  const visible = mine.filter((r) => (status === "All" || r.status === status) && `${r.name} ${r.post}`.toLowerCase().includes(query.toLowerCase()));
  const picked = mine.filter((r) => selected.includes(r.id));
  const allChecked = visible.length > 0 && visible.every((r) => selected.includes(r.id));

  const toggle = (id: number) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const choose = (p: Platform) => { setTab(p); setSelected([]); setQuery(""); setStatus("All"); setNote(""); };

  function scrape(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    // TODO: replace this timeout with your scraping API call
    setTimeout(() => {
      setRows((r) => [{ id: Date.now(), platform: tab, name: "Sample Lead", post: "Demo record, not real scraped data.", likes: 0, comments: 0, date: "Dec 22, 2026", status: "New" }, ...r]);
      setBusy(false);
      setNote("Demo record added. Connect your API to fetch real data.");
    }, 900);
  }

  function exportCsv() {
    const list = picked.length ? picked : visible;
    const cell = (v: string | number) => `"${String(v).replace(/^[=+\-@]/, "'$&").replaceAll('"', '""')}"`;
    const csv = [["Name", "Post", "Date", "Status"], ...list.map((r) => [r.name, r.post, r.date, r.status])].map((l) => l.map(cell).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = `${tab.toLowerCase()}-leads.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }
const [demoLoading, setDemoLoading] = useState(false);
const [dataMode, setDataMode] = useState<"empty" | "new" | "stored">("empty");

const dummyPosts = [
  {
    id: 1,
    author: "Rahul Sharma",
    platform: tab,
    content: "Looking for experienced professionals for our growing team. Interested candidates can connect with us.",
    date: "2 hours ago",
    engagement: "24 interactions",
  },
  {
    id: 2,
    author: "Priya Verma",
    platform: tab,
    content: "We are exploring new business opportunities and looking to connect with industry professionals.",
    date: "5 hours ago",
    engagement: "18 interactions",
  },
  {
    id: 3,
    author: "Amit Singh",
    platform: tab,
    content: "Sharing an exciting opportunity for professionals interested in automation and AI.",
    date: "1 day ago",
    engagement: "32 interactions",
  },
];

const handleDemoScrape = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setDemoLoading(true);
  setDataMode("empty");

  await new Promise((resolve) => setTimeout(resolve, 2000));

  setDataMode("new");
  setDemoLoading(false);
};

const handleFetchAll = async () => {
  setDemoLoading(true);
  setDataMode("empty");

  await new Promise((resolve) => setTimeout(resolve, 2000));

  setDataMode("stored");
  setDemoLoading(false);
};
  return (
    <main className="bg-page-backdrop min-h-screen overflow-x-clip">
      {/* HERO: header + content fill exactly one screen on desktop */}
      <section className="relative flex min-h-screen flex-col lg:h-screen lg:min-h-[640px]">
        <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1024 440" preserveAspectRatio="none">
          <defs>
            <linearGradient id="wave" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--brand-indigo)" stopOpacity=".13" />
              <stop offset="1" stopColor="var(--brand-sky)" stopOpacity=".02" />
            </linearGradient>
          </defs>
          <path fill="url(#wave)" d="M0 150C25 110 60 88 105 100C165 115 170 190 250 215C310 235 350 205 400 230V440H0Z" />
          <path fill="url(#wave)" d="M1024 70C960 80 945 155 885 175C830 195 790 170 735 215C690 250 650 260 600 260V440H1024Z" />
          <path fill="url(#wave)" d="M0 330C150 260 290 390 500 350S850 270 1024 340V440H0Z" />
        </svg>

        {/* <header className="relative z-30 mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link href="/" className="flex items-center gap-2 leading-tight">
            <AudioLines className="size-9 text-(--brand-blue)" />
            <span><b className="block text-xl">AWFI</b><span className="text-[11px] font-bold">AI WorksForce</span></span>
          </Link>
          <nav className="order-last flex w-full flex-wrap justify-center gap-6 text-xs font-bold md:order-none md:w-auto">
            {Object.entries(nav).map(([label, items]) => (
              <div key={label} className="relative">
                <button onClick={() => setOpen(open === label ? "" : label)} aria-expanded={open === label} className="flex items-center gap-1">{label}<ChevronDown className="size-3.5" /></button>
                {open === label && (
                  <div className={`mega-menu-panel absolute left-0 top-7 w-44 p-2 ${card}`}>
                    {items.map((i) => <Link key={i} href={slug(i)} className="block rounded-md p-2 hover:bg-(--bg-lavender-tint)">{i}</Link>)}
                  </div>
                )}
              </div>
            ))}
            <Link href="/pricing">Pricing</Link>
          </nav>
          <div className="flex gap-3 text-xs font-bold">
            <Link href="/book-demo" className="rounded-lg border border-(--text-primary) px-4 py-2">Book a Demo</Link>
            <Link href="/get-started" className="bg-brand-gradient shadow-brand-btn flex items-center gap-1 rounded-lg px-4 py-2 text-white">Get Started<ArrowRight className="size-4" /></Link>
          </div>
        </header> */}

        <div className="relative mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col items-center px-4  pt-20 pb-4 text-center">
          <span className="flex items-center gap-2 rounded-full bg-(--bg-lavender-pill) px-4 py-1.5 text-sm font-bold"><Database className="size-4 text-(--brand-blue)" />AI Data Mining Agent</span>
          <h1 className="mt-2 text-3xl font-bold leading-tight md:text-5xl">
            Extract Real Leads &amp; Business Data<br />from <span className="text-brand-gradient underline decoration-(--brand-blue) decoration-2 underline-offset-8">Social Media with AI</span>
          </h1>
          <p className="mt-3 max-w-lg text-sm text-(--text-secondary) md:text-base">Scrap, collect and organize valuable leads and opportunities from Facebook, Instagram, LinkedIn and Reddit — all in one place.</p>
          <div className="relative mt-2 flex w-full flex-1 flex-col lg:min-h-0">
            <div className="relative h-72 lg:mx-52 lg:h-auto lg:flex-1">
  {/* Soft faded background glow */}
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <div className="h-[85%] w-[90%] rounded-full bg-gradient-to-br from-blue-700/50 via-indigo-400/35 to-purple-700/20 blur-[65px]" />
    </div>

              <Image src="/data-mining-agent-hero-img.png" alt="AI data mining robot with social media platforms" fill priority sizes="(min-width:1024px) 600px, 100vw" className="object-contain" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:contents">
              {features.map(([Icon, text, pos]) => (
                <div key={text} className={`${card} ${pos} flex items-center gap-3 p-3.5 text-left text-[13px] font-bold lg:absolute lg:w-48`}><Icon className="size-7 shrink-0 text-(--brand-blue)" />{text}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6">
        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="rounded-full bg-(--bg-lavender-pill) px-3 py-1 text-xs font-bold text-(--brand-blue)">HOW IT WORKS</span>
              <h2 className="mt-2 text-3xl font-bold">From Social Media to CRM in 4 Steps</h2>
            </div>
            <p className="max-w-60 text-sm">Automate data collection, save, review and push the best leads to your CRM.</p>
          </div>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {steps.map(([Icon, title, text], i) => (
              <li key={title} className={`${card} relative flex gap-3 p-3`}>
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-(--bg-lavender-tint) text-(--brand-blue)"><Icon /></span>
                <div><h3 className="text-sm font-bold">{title}</h3>
                <p className="mt-1 text-[12px]">{text}</p></div>
                {i < 3 && <ArrowRight aria-hidden className="absolute -right-8 top-1/2 hidden size-5 -translate-y-1/2 text-(--brand-blue) lg:block" />}
              </li>
            ))}
          </ol>
        </section>

 <section
  id="dashboard"
  className="h-screen min-h-[640px] w-full overflow-hidden scroll-mt-0"
>
  <SocialMiningAgentWorkspace />
</section>


        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {platforms.map((p) => (
            <button key={p} disabled={busy} onClick={() => { choose(p); document.getElementById("dashboard")?.scrollIntoView(); }} className={`${card} flex items-start gap-3 p-4 text-left`}>
              <Brand name={p} /><span className="text-[11px]"><b className="mb-2 block text-sm">{p} Scraper</b>{config[p].card}</span>
            </button>
          ))}
        </section>

        <section className="bg-cta-banner flex flex-wrap items-center justify-between gap-5 rounded-2xl p-6 text-white">
          <div className="flex items-center gap-4"><Database className="size-14" /><h2 className="text-xl font-extrabold">Start Mining Valuable<br />Data from <span className="text-(--brand-cyan)">Social Media</span></h2></div>
          <ul className="space-y-1 text-xs">
            {["Multi-platform scraping (FB, IG, LinkedIn, Reddit)", "Auto data storage & fetch", "Add real data to CRM (External Leads)"].map((t) => <li key={t} className="flex gap-2"><CheckCircle2 className="size-4" />{t}</li>)}
          </ul>
          <Link href="/book-demo" className="flex items-center gap-2 rounded-lg bg-(--bg-surface) px-5 py-3 text-sm font-bold text-(--text-primary)">Book a Free Demo<ArrowRight className="size-4" /></Link>
        </section>
      </div>
    </main>
  );
}