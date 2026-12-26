"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Inter } from "next/font/google";
import {
  ArrowRight, AudioLines, BarChart3, BookOpen, CalendarDays, ChevronDown, ChevronRight, Clock, Flame,
  GraduationCap, Mail, Megaphone, Search, Sparkles, Star, UsersRound,
} from "lucide-react";

const inter = Inter({ subsets: ["latin"] });
const NAV = ["Product", "AI Agents", "CRM", "Automation", "Use Cases", "Resources", "Pricing"];
const TABS = [
  { t: "All Posts" }, { t: "AI & Automation", icon: Sparkles }, { t: "Business Growth", icon: BarChart3 },
  { t: "Industry Use Cases", icon: UsersRound }, { t: "Guides & How-to", icon: GraduationCap }, { t: "Product & Updates", icon: Megaphone },
];
const SIDE = [
  { tag: "Real Estate", t: "How AI is Transforming Real Estate Lead Management", day: 18, min: 6, img: "estate" },
  { tag: "Recruitment", t: "AI in Recruitment: Hire Faster, Smarter and Better", day: 16, min: 7, img: "recruit" },
];
const POSTS = [
  { tag: "AI & Automation", cat: "AI & Automation", t: "What are AI Agents and How They Work?", d: "A simple guide to AI agents, their types, real-world use cases and business benefits.", day: 14, min: 6, img: "agents" },
  { tag: "Business Growth", cat: "Business Growth", t: "10 Ways AI Automation Can Grow Your Business", d: "Practical automation ideas to save time, reduce costs and increase revenue.", day: 12, min: 7, img: "growth" },
  { tag: "Education", cat: "Industry Use Cases", t: "AI for Education: Boost Admissions and Student Engagement", d: "How educational institutes can use AI to handle enquiries, follow-ups and admissions at scale.", day: 10, min: 6, img: "education" },
  { tag: "Healthcare", cat: "Industry Use Cases", t: "How AI is Improving Patient Engagement in Healthcare", d: "Use cases, benefits and a practical roadmap for healthcare providers.", day: 8, min: 7, img: "health" },
];
const TRENDING = [
  { t: "AI for Real Estate: Use Cases & Benefits", min: 5 },
  { t: "AI Follow-Up Agents: Never Lose a Lead Again", min: 6 },
  { t: "AI in E-commerce: Cart Recovery & Repeat Sales", min: 6 },
];
const date = (d: number) => `Dec ${String(d).padStart(2, "0")}, 2026`;
const tagCls = "inline-block rounded-full bg-violet-100 px-2.5 py-0.5 text-[10px] font-bold text-violet-700";
const card = "rounded-2xl border border-indigo-100 bg-white shadow-brand-card";
const dark = "rounded-2xl bg-gradient-to-br from-[#070b3d] via-[#140f62] to-[#3b17a8] text-white";

function HeroArt() {
  return (
    <svg viewBox="520 65 460 270" className="w-full" aria-hidden>
      <defs>
        <linearGradient id="tile" x2="1" y2="1"><stop stopColor="#8b6cff" /><stop offset="1" stopColor="#3a1fc4" /></linearGradient>
        <linearGradient id="metal" x2="0" y2="1"><stop stopColor="#e4e6ff" /><stop offset="1" stopColor="#7d7fe8" /></linearGradient>
        <radialGradient id="glow"><stop stopColor="#a855f7" stopOpacity=".8" /><stop offset="1" stopColor="#a855f7" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="750" cy="300" rx="230" ry="45" fill="url(#glow)" />
      {/* laptop */}
      <path d="M674 124 L836 108 Q843 108 841 116 L811 275 L646 273 Q639 272 641 265 L666 132 Q668 125 674 124Z" fill="url(#metal)" />
      <path d="M677 134 L828 120 L803 263 L654 262Z" fill="#f1f0ff" />
      <path d="M696 160 L757 155 L749 208 L687 210Z" fill="url(#tile)" />
      <path d="M697 199 L715 176 L726 191 L736 183 L746 199Z" fill="#fff" />
      <circle cx="741" cy="171" r="5" fill="#fff" />
      <path d="M765 164L810 160 M762 179L807 176 M759 194L794 192 M684 224L797 219 M681 237L795 233 M678 250L755 248" stroke="#a5a0ee" strokeWidth="5" strokeLinecap="round" />
      <path d="M641 270 L813 276 L777 310 L555 296Z" fill="url(#metal)" />
      <path d="M555 296 L777 310 L776 317 Q774 320 765 319 L562 304Z" fill="#5149c9" />
      <path d="M638 278L780 284 M626 285L772 292 M614 292L725 298" stroke="#5b55c8" strokeWidth="4" strokeDasharray="10 3" />
      {/* books and mug */}
      {[[848, 230, 106, "#5b34d6"], [843, 254, 112, "#7c5cf0"], [852, 272, 108, "#3b3fc4"]].map(([x, y, w, c]) => (
        <g key={y}><rect x={x} y={y} width={w} height="21" rx="4" fill={c as string} /><rect x={+x! + 9} y={+y! + 5} width={+w! - 9} height="11" fill="#e6e8ff" /></g>
      ))}
      <path d="M865 281c20-4 18 26-2 21" fill="none" stroke="#dfe1ff" strokeWidth="6" />
      <path d="M825 272h42v36q-21 12-42 0Z" fill="url(#metal)" />
      <ellipse cx="846" cy="272" rx="21" ry="5" fill="#3b2a8f" />
      {/* floating badges */}
      <g className="">
        <rect x="620" y="83" width="64" height="62" rx="14" fill="url(#tile)" stroke="#b9a6ff" strokeWidth="2" transform="rotate(-7 652 114)" />
        <text x="652" y="126" textAnchor="middle" fontSize="34" fontWeight="800" fill="#fff">AI</text>
      </g>
      <g className="" style={{ animationDelay: "1s" }}>
        <circle cx="581" cy="207" r="35" fill="#2a3fd0" stroke="#60a5fa" strokeWidth="2" />
        <path d="M573 214c-12-11-6-29 8-29s20 18 8 29l-2 7h-12Z" fill="#dbeafe" />
        <path d="M576 226h10M578 231h6" stroke="#dbeafe" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g className="" style={{ animationDelay: "2s" }}>
        <circle cx="896" cy="160" r="31" fill="url(#tile)" stroke="#c084fc" strokeWidth="2" />
        <path d="M882 174v-11M896 174v-21M910 174v-31" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function Meta({ day, min }: { day?: number; min: number }) {
  return (
    <span className="flex gap-4 text-[11px]">
      {day && <span className="flex items-center gap-1.5"><CalendarDays className="size-3.5" />{date(day)}</span>}
      <span className="flex items-center gap-1.5"><Clock className="size-3.5" />{min} min read</span>
    </span>
  );
}

export default function BlogsPage() {
  const [tab, setTab] = useState("All Posts");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("latest");
  const posts = POSTS.filter((p) => (tab === "All Posts" || p.cat === tab) && `${p.t} ${p.d} ${p.tag}`.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (sort === "latest" ? b.day - a.day : a.day - b.day));
  const wrap = "mx-auto w-full max-w-7xl px-4";
  const btn = "inline-flex items-center justify-center gap-2 rounded-xl font-bold";
  const wave = <svg viewBox="0 0 1000 80" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full" aria-hidden><path d="M0 20C200 90 350 40 550 55S850 80 1000 10V80H0Z" fill="#7c3aed" opacity=".55" /></svg>;

  return (
    <main className={`${inter.className} bg-page-backdrop min-h-screen overflow-x-hidden pb-8 text-[#0b1248]`}>
      <style>{`.bh-float{animation:bh 4s ease-in-out infinite}@keyframes bh{50%{translate:0 -7px}}@media (prefers-reduced-motion:reduce){.bh-float{animation:none}}`}</style>

      <header className="bg-white/90">
        <div className={`${wrap} flex h-[53px] items-center justify-between`}>
          <Link href="/" className="flex items-center gap-1.5">
            <AudioLines className="size-9 text-blue-600" />
            <span className="leading-none"><b className="block text-lg">AWFI</b><small className="text-[10px] font-bold">AI WorksForce</small></span>
          </Link>
          <nav className="hidden gap-5 text-xs font-bold lg:flex">
            {NAV.map((n) => <Link key={n} href="#" className="flex items-center gap-0.5">{n}{n !== "CRM" && n !== "Pricing" && <ChevronDown className="size-3" />}</Link>)}
          </nav>
          <div className="flex gap-4 text-xs">
            <Link href="#" className={`${btn} hidden h-8 border border-indigo-900 px-4 sm:flex`}>Book a Demo</Link>
            <Link href="#" className={`${btn} h-8 bg-blue-600 px-4 text-white`}>Get Started <ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-br from-[#070b3d] via-[#140f62] to-[#3b17a8] text-white">
        {wave}
        <div className={`${wrap} relative grid min-h-[297px] items-center md:grid-cols-[1fr_1fr]`}>
          <div className="py-8">
            <p className="inline-flex items-center gap-2 rounded-full bg-indigo-700/60 px-3.5 py-1.5 text-xs font-bold"><BookOpen className="size-4" />Resources <ChevronRight className="size-3" /> Blogs &amp; Insights</p>
            <h1 className="mt-4 text-[40px] font-extrabold tracking-tight">Blogs &amp; Insights</h1>
            <p className="mt-2 max-w-[410px] text-sm leading-[22px] text-indigo-50">Explore expert insights, practical guides and real-world use cases on AI, automation and business growth.</p>
            <label className="mt-6 flex h-11 max-w-[425px] items-center gap-3 rounded-full bg-white pl-4 pr-1.5 text-[#0b1248]">
              <Search className="size-4" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles, topics or use cases..." aria-label="Search articles" className="min-w-0 flex-1 bg-transparent text-xs outline-none" />
              <a href="#latest" aria-label="Show results" className="grid size-8 place-items-center rounded-full bg-blue-600 text-white"><ArrowRight className="size-4" /></a>
            </label>
          </div>
          <HeroArt />
        </div>
      </section>

      <div className={`${wrap} flex flex-wrap justify-between gap-2 py-5`}>
        {TABS.map(({ t, icon: Icon }) => (
          <button key={t} onClick={() => setTab(t)} aria-pressed={tab === t} className={`${btn} h-11 rounded-full border px-4 text-xs ${tab === t ? "border-blue-600 bg-blue-600 text-white" : "border-indigo-200 bg-white"}`}>
            {Icon && <Icon className="size-5 text-current" />}{t}
          </button>
        ))}
      </div>

      <section className={`${wrap} grid gap-5 md:grid-cols-[615px_1fr]`}>
        <article className={`${dark} relative min-h-[307px] overflow-hidden p-7`}>
          <Image src="/blogs/featured.png" alt="" width={265} height={222} className="absolute right-1 top-5 hidden [mask-image:radial-gradient(closest-side,#000_75%,transparent)] sm:block" />
          <div className="relative max-w-[320px]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-3 py-1 text-[11px] font-bold"><Star className="size-3 fill-current" />Featured</span>
            <h2 className="mt-4 text-[28px] font-extrabold leading-[35px]">AI Adoption ki<br /><span className="text-cyan-400">Shuruaat:</span> A Practical Guide for Businesses</h2>
            <p className="mb-5 mt-3 text-xs leading-5 text-indigo-100">Learn how to start your AI adoption journey, prioritize the right use cases and get real business results.</p>
            <Meta day={20} min={8} />
          </div>
          <Link href="#" className={`${btn} relative mt-3 h-9 bg-white px-5 text-xs text-[#0b1248] sm:absolute sm:bottom-4 sm:right-5`}>Read Full Article <ArrowRight className="size-4 text-blue-600" /></Link>
        </article>
        <div className="grid gap-4">
          {SIDE.map((s) => (
            <Link key={s.t} href="#" className={`${card} flex items-center gap-4 p-2`}>
              <Image src={`/blogs/${s.img}.png`} alt="" width={117} height={102} className="shrink-0 rounded-lg" />
              <span><span className={tagCls}>{s.tag}</span><b className="my-2 block text-sm leading-5">{s.t}</b><Meta day={s.day} min={s.min} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section id="latest" className={`${wrap} grid items-start gap-7 pt-6 md:grid-cols-[1fr_310px]`}>
        <div>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-extrabold">Latest Blogs</h2>
            <label className="flex items-center gap-3 text-xs font-bold">Sort by:
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-9 rounded-xl border border-indigo-200 bg-white px-3">
                <option value="latest">Latest</option><option value="oldest">Oldest</option>
              </select>
            </label>
          </div>
          <ul className="mt-3 divide-y divide-indigo-100">
            {posts.map((p) => (
              <li key={p.t}>
                <Link href="#" className="flex flex-col gap-4 py-3 sm:flex-row sm:items-center">
                  <Image src={`/blogs/${p.img}.png`} alt="" width={145} height={92} className="h-[92px] w-[145px] shrink-0 rounded-xl object-cover" />
                  <span className="flex-1"><span className={tagCls}>{p.tag}</span><b className="mt-1 block text-sm">{p.t}</b><span className="block text-[11px] leading-[18px]">{p.d}</span></span>
                  <span className="shrink-0 sm:w-24 [&>span]:sm:flex-col [&>span]:sm:gap-2"><Meta day={p.day} min={p.min} /></span>
                </Link>
              </li>
            ))}
          </ul>
          {!posts.length && <p className="py-8 text-center text-sm">No articles match. Try another topic or search term.</p>}
          <div className="mt-3 text-center">
            <button className={`${btn} h-9 rounded-full border border-indigo-900 bg-white px-6 text-xs`}>Load More Articles <ChevronDown className="size-4" /></button>
          </div>
        </div>

        <aside className="space-y-4">
          <div className={`${dark} p-6`}>
            <div className="flex items-center gap-4"><Mail className="size-11 shrink-0 text-violet-300" /><h2 className="text-base font-extrabold leading-5">Get the Latest Insights in Your Inbox</h2></div>
            <p className="my-3 text-xs leading-[18px]">Subscribe to receive new blogs, use cases and AI updates from AWFI.</p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
              <input type="email" required placeholder="Enter your email address" aria-label="Email address" className="h-10 w-full rounded-xl bg-white px-4 text-xs text-[#0b1248]" />
              <button className={`${btn} h-10 w-full bg-blue-600 text-xs`}>Subscribe Now <ArrowRight className="size-4" /></button>
            </form>
          </div>
          <div className={`${card} p-5`}>
            <h2 className="flex items-center gap-2 font-extrabold"><Flame className="size-5 fill-orange-400 text-orange-500" />Trending Articles</h2>
            <ol className="mt-1 divide-y divide-indigo-100">
              {TRENDING.map((a, i) => (
                <li key={a.t}>
                  <Link href="#" className="flex items-center gap-3 py-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-violet-200 text-sm font-bold text-violet-700">{i + 1}</span>
                    <span className="flex-1"><b className="mb-1 block text-xs">{a.t}</b><Meta min={a.min} /></span>
                    <ChevronRight className="size-4 text-blue-700" />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </section>

      <section className={`${wrap} pt-8`}>
        <div className={`${dark} relative flex min-h-[125px] flex-col items-center gap-5 overflow-hidden p-6 md:flex-row md:px-10`}>
          {wave}
          <BookOpen className="relative size-14 shrink-0 text-blue-400" />
          <h2 className="relative border-l border-white/20 pl-5 text-2xl font-extrabold leading-8">Ready to See AI in Action<br />for Your Business?</h2>
          <p className="relative flex-1 text-xs leading-5">Explore real use cases, success stories and practical insights — or book a demo to discuss your requirements.</p>
          <Link href="#" className={`${btn} relative h-10 shrink-0 bg-white px-7 text-xs text-[#0b1248]`}>Book a Demo <ArrowRight className="size-4" /></Link>
        </div>
      </section>
    </main>
  );
}