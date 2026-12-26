import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import {
  AppWindow, ArrowRight, AudioLines, BarChart3, Bot, Check, ChevronDown, Cpu, Database, Eye, Filter, Gem, Globe,
  GraduationCap, Headset, HeartPulse, Home, Info, Layers, Megaphone, MessageCircleMore, PieChart, Play, Settings,
  ShoppingCart, Target, UserRound, UsersRound, Waypoints, Zap,
} from "lucide-react";

const inter = Inter({ subsets: ["latin"] });
const NAV = ["Product", "AI Agents", "CRM", "Automation", "Use Cases", "Resources", "Pricing"];
const PILLS = [
  { t: "AI Automation", icon: Cpu }, { t: "AI Agents", icon: Bot }, { t: "AI Customer Ops", icon: Headset },
  { t: "AI Sales & Outreach", icon: BarChart3 }, { t: "Business Intelligence", icon: Layers },
];
const STATS = [
  { v: "100+", l: "Businesses Served", icon: UsersRound }, { v: "50+", l: "AI Automations Deployed", icon: Layers },
  { v: "10+", l: "Industry Use Cases", icon: Zap }, { v: "India & Global", l: "Clients", icon: Globe },
];
const PURPOSE = [
  { t: "Our Mission", d: "To make AI practical, affordable and impactful for businesses of every size.", icon: Target, bg: "bg-blue-100/70", c: "text-blue-600" },
  { t: "Our Vision", d: "To become a trusted global partner for AI-driven business transformation.", icon: Eye, bg: "bg-violet-100/70", c: "text-violet-600" },
];
const VALUES = ["Business Impact First", "Simplicity & Practicality", "Customer Success", "Continuous Innovation"];
const SERVICES = [
  { t: "AI Operations", icon: Headset }, { t: "AI Automation", icon: Settings }, { t: "AI Agents", icon: Bot },
  { t: "AI Customer Operations", icon: UsersRound }, { t: "AI Sales & Outreach", icon: Megaphone }, { t: "AI Lead Generation", icon: Filter },
  { t: "AI Data & Research", icon: Database }, { t: "AI Digital Marketing", icon: BarChart3 }, { t: "AI CRM Automation", icon: AppWindow },
  { t: "AI Workflow Automation", icon: Waypoints }, { t: "AI Chatbots & Voice Agents", icon: MessageCircleMore }, { t: "AI Business Intelligence", icon: PieChart },
];
const INDUSTRIES = [
  { t: "Real Estate", icon: Home, bg: "bg-violet-50", c: "text-violet-600" },
  { t: "Recruitment", icon: UsersRound, bg: "bg-violet-100/70", c: "text-violet-600" },
  { t: "Education", icon: GraduationCap, bg: "bg-green-50", c: "text-blue-600" },
  { t: "Healthcare", icon: HeartPulse, bg: "bg-orange-50", c: "text-fuchsia-600" },
  { t: "E-commerce", icon: ShoppingCart, bg: "bg-fuchsia-50", c: "text-violet-600" },
  { t: "Consulting", icon: UserRound, bg: "bg-blue-50", c: "text-blue-600" },
];

const wrap = "mx-auto w-full max-w-7xl px-4 sm:px-6";
const btn = "inline-flex items-center justify-center gap-2 rounded-xl font-bold";
const card = "shadow-brand-card rounded-2xl border border-indigo-100";
const dark = "relative overflow-hidden bg-gradient-to-br from-[#070b3d] via-[#140f62] to-[#3b17a8] text-white";

const Wave = () => (
  <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full" aria-hidden>
    <path d="M0 15C190 100 330 35 520 50S800 85 950 50S1130 20 1200 35V80H0Z" fill="#6d28d9" opacity=".55" />
    <path d="M0 55C220 30 380 85 620 68S960 35 1200 65V80H0Z" fill="#7c3aed" opacity=".5" />
  </svg>
);

function Heading({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="text-center">
      <h2 className="flex items-center justify-center gap-5 text-2xl font-extrabold xl:text-3xl"><span className="h-0.5 w-12 shrink-0 bg-violet-600" />{title}<span className="h-0.5 w-12 shrink-0 bg-violet-600" /></h2>
      <p className="mt-1 text-sm">{sub}</p>
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className={`${inter.className} bg-page-backdrop min-h-screen overflow-x-hidden pb-7 text-[#0b1248]`}>
      <header className="bg-white/90">
        <div className={`${wrap} flex h-14 items-center justify-between xl:h-16`}>
          <Link href="/" className="flex items-center gap-1.5">
            <AudioLines className="size-9 text-blue-600" />
            <span className="leading-none"><b className="block text-lg">AWFI</b><small className="text-[10px] font-bold">AI WorksForce</small></span>
          </Link>
          <nav className="hidden gap-[18px] text-xs font-bold lg:flex xl:gap-8 xl:text-sm">
            {NAV.map((n) => <Link key={n} href="#" className="flex items-center gap-0.5">{n}{n !== "CRM" && n !== "Pricing" && <ChevronDown className="size-3" />}</Link>)}
          </nav>
          <div className="flex gap-4 text-xs xl:text-sm">
            <Link href="#" className={`${btn} hidden h-9 border border-indigo-900 px-5 sm:flex`}>Book a Demo</Link>
            <Link href="#" className={`${btn} h-9 bg-blue-600 px-5 text-white`}>Get Started <ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </header>

      <section className={dark}>
        {/* building image, faded into the navy background on the left */}
        <div className="relative h-64 lg:absolute lg:inset-y-0 lg:left-[38%] lg:right-0 lg:order-none lg:h-auto">
          <Image src="/home-right-img.png" alt="AI WorksForce office building" fill priority sizes="(min-width: 1024px) 62vw, 100vw" className="object-cover lg:[mask-image:linear-gradient(to_right,transparent,#000_22%)]" />
        </div>
        <div className={`${wrap} relative flex flex-col justify-between gap-6 pb-16 pt-8 lg:min-h-[470px] lg:flex-row lg:items-center`}>
          <div className="max-w-[480px]">
            <p className="inline-flex items-center gap-2 rounded-full bg-indigo-700/60 px-3.5 py-1.5 text-xs font-bold"><Info className="size-4" />About AI WorksForce</p>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight xl:text-[44px]">About <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-fuchsia-400 bg-clip-text text-transparent">AI WorksForce</span></h1>
            <p className="mt-3 text-lg font-extrabold leading-7 xl:text-[22px]">We help businesses grow with AI Operations, Automation and AI Agents.</p>
            <p className="mt-3 text-sm leading-[22px] text-indigo-50">AI WorksForce is the brand of AWFI Intelligence Private Limited (AWFI). We build practical, business-ready AI solutions that automate work, engage customers, generate leads and drive measurable growth.</p>
            <div className="mt-5 flex flex-wrap gap-4 text-sm">
              <a href="#solutions" className={`${btn} h-10 bg-blue-600 px-6`}>Our Solutions <ArrowRight className="size-4" /></a>
              <Link href="#" className={`${btn} h-10 border border-white/70 px-7`}><Play className="size-4" />Book a Demo</Link>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-3 lg:w-[210px] lg:grid-cols-1">
            {PILLS.map(({ t, icon: Icon }) => (
              <li key={t} className="flex h-12 items-center gap-3 rounded-2xl bg-white/95 px-4 text-xs font-bold text-[#0b1248] shadow-lg"><Icon className="size-7 shrink-0 text-violet-600" />{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <ul className={`${wrap} relative z-10 -mt-7`}>
        <li className={`${card} grid gap-4 bg-white/95 p-4 sm:grid-cols-2 lg:grid-cols-4`}>
          {STATS.map(({ v, l, icon: Icon }) => (
            <div key={l} className="flex items-center justify-center gap-4 border-indigo-100 lg:border-r lg:last:border-0">
              <Icon className="size-10 shrink-0 text-violet-600" />
              <p><b className="block text-xl font-extrabold">{v}</b><span className="text-xs">{l}</span></p>
            </div>
          ))}
        </li>
      </ul>

      <section className={`${wrap} grid gap-5 pt-6 md:grid-cols-3`}>
        {PURPOSE.map(({ t, d, icon: Icon, bg, c }) => (
          <article key={t} className={`${card} ${bg} flex items-start gap-4 p-6`}>
            <Icon className={`${c} size-11 shrink-0`} />
            <div><h2 className="text-xl font-extrabold">{t}</h2><p className="mt-3 text-sm leading-[21px]">{d}</p></div>
          </article>
        ))}
        <article className={`${card} flex items-start gap-4 bg-green-50 p-6`}>
          <Gem className="size-11 shrink-0 text-green-500" />
          <div>
            <h2 className="text-xl font-extrabold">Our Values</h2>
            <ul className="mt-3 space-y-1.5 text-[13px]">
              {VALUES.map((v) => <li key={v} className="flex items-center gap-2"><span className="grid size-4 place-items-center rounded-full bg-green-500 text-white"><Check className="size-3" strokeWidth={4} /></span>{v}</li>)}
            </ul>
          </div>
        </article>
      </section>

      <section id="solutions" className={`${wrap} pt-6`}>
        <Heading title="What We Do" sub="End-to-end AI solutions to automate, scale and grow your business." />
        <ul className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-12">
          {SERVICES.map(({ t, icon: Icon }, i) => (
            <li key={t} className={`${card} flex flex-col items-center gap-2 px-1 py-3 text-center text-[11px] font-bold leading-[14px] ${i === 2 ? "bg-green-50 text-[#0b1248]" : i % 2 ? "bg-violet-50" : "bg-blue-50"}`}>
              <Icon className={`size-8 ${i === 2 ? "text-green-600" : i % 2 ? "text-violet-600" : "text-blue-600"}`} />{t}
            </li>
          ))}
        </ul>
      </section>

      <section className={`${wrap} grid items-center gap-8 pt-7 lg:grid-cols-[2fr_3fr]`}>
        <div>
          <p className="inline-block rounded-full bg-[var(--bg-lavender-pill)] px-3 py-1 text-xs font-bold text-violet-700">Our Story</p>
          <h2 className="mt-3 text-2xl font-extrabold leading-8 xl:text-[32px] xl:leading-10">From a Simple Idea to an AI Growth Partner</h2>
          <p className="mt-3 border-l-2 border-violet-600 pl-4 text-sm leading-6">AI WorksForce (AWFI) was founded with a clear goal — to help businesses use AI in a practical and result-driven way. What started as a small initiative to build AI automations has today grown into a full-stack AI solutions company, serving businesses across multiple industries in India and internationally.</p>
        </div>
        <div className="shadow-brand-card relative aspect-[558/250] overflow-hidden rounded-2xl">
          <Image src="/office-img.png" alt="The AWFI team working in their office" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section className={`${wrap} pt-7`}>
        <Heading title="Industries We Serve" sub="AI solutions tailored for real business needs across diverse industries." />
        <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {INDUSTRIES.map(({ t, icon: Icon, bg, c }) => (
            <li key={t} className={`${card} ${bg} flex flex-col items-center gap-2 py-4 text-sm font-extrabold`}><Icon className={`${c} size-10`} />{t}</li>
          ))}
        </ul>
      </section>

      <section className={`${wrap} pt-8`}>
        <div className={`${dark} flex min-h-[140px] flex-col items-center gap-6 rounded-2xl p-6 lg:flex-row lg:px-10`}>
          <Wave />
          <AudioLines className="relative size-16 shrink-0 text-blue-400" />
          <h2 className="relative border-l border-white/20 pl-6 text-2xl font-extrabold leading-8">Let’s Build Your<br /><span className="text-cyan-400">AI-Powered Business</span> Together</h2>
          <ul className="relative flex-1 space-y-2 border-white/20 text-xs lg:border-l lg:pl-6 xl:text-sm">
            {["Automate your business operations", "Improve customer engagement", "Drive real and measurable growth"].map((t) => (
              <li key={t} className="flex items-center gap-3"><span className="grid size-4 place-items-center rounded-full bg-blue-500"><Check className="size-3" strokeWidth={4} /></span>{t}</li>
            ))}
          </ul>
          <Link href="#" className={`${btn} relative h-10 shrink-0 bg-white px-7 text-xs text-[#0b1248]`}>Book a Demo <ArrowRight className="size-4" /></Link>
        </div>
      </section>
    </main>
  );
}