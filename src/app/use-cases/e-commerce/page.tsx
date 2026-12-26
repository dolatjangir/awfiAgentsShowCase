import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import {
  AudioLines, ArrowRight, Bot, Check, ChevronDown, FileText, Layers, Megaphone,
  MessageCircle, MessageSquareText, Monitor, Package, Phone, Play, RefreshCw,
  ShoppingBag, ShoppingCart, Store, Tag, Truck, UserRound, UsersRound, Zap,
} from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

const NAV = ["Product", "AI Agents", "CRM", "Automation", "Use Cases", "Resources", "Pricing"];

function Hanger({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M9.5 6.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .7-1 1.4V11l9 6c1 .7.5 2-.7 2H3.700c-1.2 0-1.7-1.3-.7-2l9-6" />
    </svg>
  );
}

// y positions are px inside the 575 x 350 diagram, matching the mockup
const OUTPUTS = [
  { t: "Answer Product Queries", icon: MessageSquareText, y: 10 },
  { t: "Recover Abandoned Carts", icon: ShoppingCart, y: 64 },
  { t: "Recommend Products", icon: Tag, y: 119 },
  { t: "Share Order & Delivery Updates", icon: Truck, y: 173 },
  { t: "Drive Repeat Purchases", icon: UserRound, y: 228 },
];
const AGENTS = [
  { t: "AI Calling Agent", d: "Call potential customers, confirm orders, handle high-value leads and do follow-ups.", icon: Phone, bg: "bg-blue-50", tile: "bg-blue-100 text-blue-600" },
  { t: "AI Sales & Support Agent", d: "Answer product queries, share product details, prices, offers and help customers buy.", icon: MessageCircle, bg: "bg-green-50", tile: "bg-green-100 text-green-600" },
  { t: "AI Cart Recovery Agent", d: "Re-engage customers who added products but didn’t complete the purchase.", icon: ShoppingCart, bg: "bg-violet-50", tile: "bg-violet-100 text-violet-700" },
  { t: "AI Marketing Agent", d: "Run personalized campaigns, send offers and new arrival updates on WhatsApp, email or SMS.", icon: Megaphone, bg: "bg-orange-50", tile: "bg-orange-100 text-orange-500" },
  { t: "AI Genie Agent", d: "Ask about orders, customers, sales trends, product performance or campaign results (from your e-commerce data).", icon: FileText, bg: "bg-blue-50", tile: "bg-blue-100 text-blue-600" },
];
const STEPS = [
  { t: "Capture & Engage", d: "Attract customers from your website, marketplace, WhatsApp and ads.", icon: Store },
  { t: "Answer & Assist", d: "Resolve product queries, share recommendations and help customers make a decision.", icon: Bot },
  { t: "Recover & Convert", d: "Automatically follow up on abandoned carts and turn interest into orders.", icon: ShoppingCart },
  { t: "Update & Support", d: "Share order confirmation, shipping, delivery and return updates.", icon: Truck },
  { t: "Retain & Grow", d: "Run re-engagement campaigns, offers and loyalty communication for repeat purchases.", icon: RefreshCw },
];
const CASES = [
  { t: "D2C Brands (Direct to Consumer)", icon: ShoppingBag },
  { t: "Online Retail Stores", icon: Store },
  { t: "Marketplaces (Seller Brands)", icon: ShoppingCart },
  { t: "Subscription Businesses", icon: Package },
  { t: "Fashion & Lifestyle", icon: Hanger },
  { t: "Electronics & Appliances", icon: Monitor },
];
const IMPACT = [
  { v: "3x", l: "Higher Conversions", icon: ShoppingCart, c: "text-cyan-400" },
  { v: "40%+", l: "More Repeat Orders", icon: UsersRound, c: "text-violet-400" },
  { v: "60%+", l: "Faster Customer Support", icon: Zap, c: "text-cyan-400" },
  { v: "100%", l: "Unified Customer & Order Data", icon: Layers, c: "text-violet-400" },
];

const css = `
@keyframes ec-dash { to { stroke-dashoffset: -24; } }
@keyframes ec-step { 0%,20%,100% { border-color: #e0e7ff; box-shadow: var(--shadow-card); } 10% { border-color: var(--brand-purple); box-shadow: var(--shadow-card-hover); } }
@keyframes ec-nudge { 50% { transform: translateX(4px); opacity: .45; } }
.ec-dash { stroke-dasharray: 6 6; animation: ec-dash 1s linear infinite; }
.ec-step { animation: ec-step 7.5s ease-in-out infinite; }
.ec-nudge { animation: ec-nudge 1.5s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { [class*="ec-"], .aw-wave { animation: none; } .ec-dot { display: none; } }
`;

function Wave() {
  const d = "M0 50 C150 0 350 100 500 50 S850 0 1000 50 S1350 100 1500 50 S1850 0 2000 50 V100 H0Z";
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 overflow-hidden">
      {["", "w2"].map((w) => (
        <svg key={w} viewBox="0 0 2000 100" preserveAspectRatio="none" className={`aw-wave ${w} bottom-0 h-full`}>
          <path d={d} fill="#6d28d9" opacity=".45" />
        </svg>
      ))}
    </div>
  );
}

function Heading({ children }: { children: string }) {
  return (
    <h2 className="flex items-center justify-center gap-5 text-center text-2xl font-extrabold text-[#0b1248] xl:text-3xl">
      <span className="h-0.5 w-12 shrink-0 bg-violet-600" />{children}<span className="h-0.5 w-12 shrink-0 bg-violet-600" />
    </h2>
  );
}

function Diagram() {
  return (
    <div className="relative h-[350px] w-[575px] origin-top-left max-sm:scale-[0.57] xl:scale-[1.2]">
      <Image src="/ecommerce/store.png" alt="Online store on a laptop with shopping bags and a parcel" width={318} height={296} priority className="absolute -left-[10px] top-[47px]" />
      <svg viewBox="0 0 575 350" className="absolute inset-0" fill="none" aria-hidden>
        {OUTPUTS.map(({ y }, i) => {
          const from = 78 + i * 14;
          const d = `M282 ${from} C325 ${from} 305 ${y + 21} 351 ${y + 21}`;
          return (
            <g key={y}>
              <path d={d} stroke="#8b5cf6" strokeWidth="6" opacity=".25" />
              <path d={d} stroke="#c084fc" strokeWidth="2" className="ec-dash" />
              <circle r="3.5" fill="#fff" className="ec-dot">
                <animateMotion path={d} dur="2s" begin={`${i * 0.35}s`} repeatCount="indefinite" />
              </circle>
            </g>
          );
        })}
      </svg>
      {OUTPUTS.map(({ t, icon: Icon, y }) => (
        <div key={t} className="absolute left-[349px] flex h-[42px] w-[228px] items-center gap-2 rounded-full border border-indigo-200 bg-white px-3 text-[11px] font-bold text-[#0b1248] shadow-lg" style={{ top: y }}>
          <Icon className="size-[22px] shrink-0 text-violet-600" />{t}
          <span className="ml-auto grid size-[18px] shrink-0 place-items-center rounded-full bg-green-500 text-white"><Check className="size-3" strokeWidth={4} /></span>
        </div>
      ))}
    </div>
  );
}

export default function EcommercePage() {
  const wrap = "mx-auto w-full max-w-7xl px-4 sm:px-6";
  const btn = "inline-flex items-center justify-center gap-2 rounded-xl font-bold";
  return (
    <main className={`${inter.className} bg-page-backdrop min-h-screen overflow-x-hidden pb-11`}>
      <style>{css}</style>

      <header className="bg-white/90">
        <div className={`${wrap} flex h-14 items-center justify-between xl:h-16`}>
          <Link href="/" className="flex items-center gap-1.5 text-[#0b1248]">
            <AudioLines className="size-9 text-blue-600" />
            <span className="leading-none"><b className="block text-lg">AWFI</b><small className="text-[10px] font-bold">AI WorksForce</small></span>
          </Link>
          <nav className="hidden items-center gap-[18px] text-xs font-bold text-[#0b1248] lg:flex xl:gap-8 xl:text-sm">
            {NAV.map((n) => (
              <Link key={n} href="#" className={`flex items-center gap-0.5 ${n === "Use Cases" ? "text-blue-700" : ""}`}>
                {n}{n !== "CRM" && n !== "Pricing" && <ChevronDown className="size-3" />}
              </Link>
            ))}
          </nav>
          <div className="flex gap-4 text-xs xl:text-sm">
            <Link href="#" className={`${btn} hidden h-8 border border-indigo-900 px-4 text-[#0b1248] sm:flex xl:h-10`}>Book a Demo</Link>
            <Link href="#" className={`${btn} h-8 bg-blue-600 px-4 text-white xl:h-10`}>Get Started <ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-br from-[#070b3d] via-[#140f62] to-[#2b148c] text-white">
        <Wave />
        <div className={`${wrap} relative grid min-h-[405px] lg:grid-cols-[1fr_575px] xl:min-h-[490px] xl:grid-cols-[1fr_690px]`}>
          <div className="relative z-10 pt-8 xl:pt-12">
            <p className="inline-flex items-center gap-2.5 rounded-full bg-indigo-700/60 px-3.5 py-1.5 text-xs font-bold xl:text-sm"><ShoppingCart className="size-4" />Use Case – E-commerce</p>
            <h1 className="mt-4 text-[30px] font-extrabold leading-[1.18] tracking-tight sm:text-[33px] xl:text-[44px]">AI for E-commerce<br />Customer Engagement,<br /><span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Sales &amp; Repeat Orders</span></h1>
            <p className="mt-3 max-w-[400px] text-sm leading-[22px] text-indigo-50 xl:max-w-[500px] xl:text-base xl:leading-7">Automate customer interactions, answer product queries, recover abandoned carts and drive more sales — with AI.</p>
            <div className="mt-4 flex flex-wrap gap-5 text-sm xl:mt-6">
              <Link href="#" className={`${btn} h-10 w-[157px] bg-blue-600 xl:h-12 xl:w-44`}>Book a Demo <ArrowRight className="size-4" /></Link>
              <Link href="#how" className={`${btn} h-10 w-[172px] border border-white/70 xl:h-12 xl:w-52`}><Play className="size-4 text-cyan-400" />See How It Works</Link>
            </div>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 pb-6 text-xs font-bold xl:mt-7 xl:text-sm">
              {["Higher Conversions", "More Orders", "Happier Customers"].map((t) => (
                <li key={t} className="flex items-center gap-2"><span className="grid size-5 place-items-center rounded-full bg-violet-600"><Check className="size-3" strokeWidth={4} /></span>{t}</li>
              ))}
            </ul>
          </div>
          <div className="pt-[21px] max-sm:h-[225px] xl:pt-7"><Diagram /></div>
        </div>
      </section>

      <section className={`${wrap} pt-5 text-center xl:pt-8`}>
        <p className="inline-block rounded-full bg-[var(--bg-lavender-pill)] px-4 py-1 text-xs font-bold text-violet-700 xl:text-sm">A Complete AI Solution for E-commerce Brands</p>
        <h2 className="mt-2 text-[28px] font-extrabold text-[#0b1248] xl:text-4xl">AI Agents for Your <span className="text-brand-gradient">E-commerce Business</span></h2>
        <p className="mt-1 text-sm text-[#0b1248] xl:text-base">A team of specialized AI agents to attract, engage, convert and retain your customers — 24/7.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-5 xl:gap-4">
          {AGENTS.map(({ t, d, icon: Icon, bg, tile }) => (
            <article key={t} className={`${bg} shadow-brand-card flex min-h-[197px] flex-col items-center rounded-2xl px-2.5 pb-3 text-[#0b1248] xl:px-4 xl:pt-3`}>
              <span className={`${tile} grid size-[58px] place-items-center rounded-full`}><Icon className="size-9" /></span>
              <h3 className="my-1 max-w-[160px] text-sm font-extrabold leading-[18px] xl:max-w-none xl:text-base">{t}</h3>
              <p className="text-[11px] leading-[18px] xl:text-[13px] xl:leading-5">{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how" className={`${wrap} pt-5 xl:pt-9`}>
        <Heading>How It Works</Heading>
        <ol className="mt-4 grid gap-[26px] sm:grid-cols-3 lg:grid-cols-5">
          {STEPS.map(({ t, d, icon: Icon }, i) => (
            <li key={t} className="ec-step relative flex min-h-[159px] flex-col items-center rounded-2xl border bg-white px-2 pb-2 pt-3 text-center text-[#0b1248]" style={{ animationDelay: `${i * 1.5}s` }}>
              <span className="absolute -top-2 left-5 grid size-8 place-items-center rounded-full bg-violet-700 text-xs font-bold text-white">0{i + 1}</span>
              <Icon className="size-9 text-violet-600" />
              <h3 className="mb-1 mt-2 text-xs font-extrabold xl:text-[15px]">{t}</h3>
              <p className="text-[11px] leading-[17px] xl:text-[13px] xl:leading-5">{d}</p>
              {i < 4 && <ArrowRight className="ec-nudge absolute -right-[23px] top-[65px] hidden size-5 text-violet-700 lg:block" strokeWidth={3} />}
            </li>
          ))}
        </ol>
      </section>

      <section className={`${wrap} pt-6 xl:pt-9`}>
        <Heading>Use Cases in E-commerce</Heading>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 xl:gap-4">
          {CASES.map(({ t, icon: Icon }) => (
            <li key={t} className="shadow-brand-card flex min-h-[63px] items-center gap-2 rounded-xl border border-indigo-100 bg-white px-3 py-2 text-[11px] font-bold leading-[17px] text-[#0b1248] xl:text-[13px]">
              <Icon className="size-8 shrink-0 text-blue-600" />{t}
            </li>
          ))}
        </ul>
      </section>

      <section className={`${wrap} pt-8`}>
        <div className="relative grid min-h-[163px] grid-cols-2 items-center gap-y-5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0b0f4a] via-[#1b147a] to-[#5a17c9] px-4 pb-6 pt-4 text-white md:grid-cols-[230px_repeat(4,1fr)] xl:grid-cols-[320px_repeat(4,1fr)]">
          <Wave />
          <h2 className="relative col-span-2 pl-5 text-[25px] font-extrabold leading-8 md:col-span-1 xl:pl-8 xl:text-3xl">Business<br />Impact for<br /><span className="text-cyan-400">E-commerce</span></h2>
          {IMPACT.map(({ v, l, icon: Icon, c }) => (
            <div key={l} className="relative flex h-full flex-col items-center justify-center border-l border-white/20 px-3 text-center">
              <Icon className={`${c} size-9`} />
              <b className="text-2xl xl:text-3xl">{v}</b>
              <span className="text-xs xl:text-sm">{l}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={`${wrap} pt-6`}>
        <div className="shadow-brand-card flex min-h-[122px] flex-col items-center justify-between gap-5 rounded-2xl border border-indigo-100 bg-white/70 p-6 text-[#0b1248] md:flex-row xl:px-10">
          <div className="flex items-center gap-6">
            <ShoppingCart className="size-[68px] shrink-0 text-violet-600" strokeWidth={1.5} />
            <h2 className="border-l border-violet-300 pl-5 text-[22px] font-extrabold leading-[29px] xl:text-[28px] xl:leading-9">Grow Your<br />E-commerce Business<br /><span className="text-brand-gradient">with AI</span></h2>
          </div>
          <ul className="space-y-2.5 text-xs font-medium xl:text-sm">
            {["Convert more visitors into customers", "Automate support and order updates", "Increase repeat purchases and customer loyalty"].map((t) => (
              <li key={t} className="flex items-center gap-3"><span className="grid size-[18px] place-items-center rounded-full bg-blue-600 text-white"><Check className="size-3" strokeWidth={4} /></span>{t}</li>
            ))}
          </ul>
          <Link href="#" className={`${btn} bg-brand-gradient shadow-brand-btn h-12 w-[170px] shrink-0 text-sm text-white`}>Book a Demo <ArrowRight className="size-4" /></Link>
        </div>
      </section>
    </main>
  );
}