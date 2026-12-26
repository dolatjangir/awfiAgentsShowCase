"use client";

import Image from "next/image";
import Link from "next/link";
import type { FormEvent } from "react";
import { Inter } from "next/font/google";
import {
  ArrowRight, AudioLines, BookOpen, Building2, CalendarDays, Check, ChevronDown, CircleHelp, Clock, GraduationCap,
  Headset, Layers, Mail, MapPin, MessageCircle, MessageCircleMore, Phone, Send, UserRound, Zap,
} from "lucide-react";

const inter = Inter({ subsets: ["latin"] });
const NAV = ["Product", "AI Agents", "CRM", "Automation", "Use Cases", "Resources", "Pricing"];
const EMAIL = "support@aiworksforce.com";
const TEL = "+919649902001";
const PANEL = [
  { t: "Talk to Our Team", icon: Zap, href: "#message" }, { t: "Get Product Support", icon: Headset, href: `mailto:${EMAIL}` },
  { t: "Book a Demo", icon: CalendarDays, href: "#message" }, { t: "Ask a Question", icon: CircleHelp, href: "#message" },
];
const HELP = [
  { t: "Book a Demo", d: "See AWFI in action for your business.", icon: CalendarDays, c: "bg-violet-100 text-violet-600", href: "#message" },
  { t: "Chat with Us", d: "Get quick answers to your questions.", icon: MessageCircleMore, c: "bg-blue-100 text-blue-600", href: "#message" },
  { t: "WhatsApp Support", d: "Talk to our team on WhatsApp.", icon: MessageCircle, c: "bg-green-100 text-green-600", href: `https://wa.me/${TEL.slice(1)}` },
  { t: "Call Us", d: "Speak with our business team.", icon: Phone, c: "bg-violet-100 text-violet-600", href: `tel:${TEL}` },
  { t: "Email Us", d: "Share your query and we’ll get back to you.", icon: Mail, c: "bg-blue-100 text-blue-600", href: `mailto:${EMAIL}` },
  { t: "Technical Support", d: "Get help with setup, integration and issues.", icon: Headset, c: "bg-orange-100 text-orange-500", href: `mailto:${EMAIL}?subject=Technical%20Support` },
];
const FIELDS = [
  { n: "Name", p: "Your Name *", type: "text", icon: UserRound, req: true },
  { n: "Email", p: "Your Email *", type: "email", icon: Mail, req: true },
  { n: "Phone", p: "Your Phone Number *", type: "tel", icon: Phone, req: true },
  { n: "Company", p: "Company Name", type: "text", icon: Building2, req: false },
];
const LINKS = [
  { t: "Documentation", icon: BookOpen, href: "/documentation" }, { t: "AI Guides", icon: GraduationCap, href: "/guides" },
  { t: "FAQs", icon: CircleHelp, href: "#" }, { t: "Help Center", icon: Headset, href: "#" },
];

const wrap = "mx-auto w-full max-w-7xl px-4 sm:px-6";
const btn = "inline-flex items-center justify-center gap-2 rounded-xl font-bold";
const card = "shadow-brand-card rounded-2xl border border-indigo-100 bg-white";
const dark = "relative overflow-hidden bg-gradient-to-br from-[#070b3d] via-[#140f62] to-[#3b17a8] text-white";
const field = "flex items-center gap-3 rounded-xl border border-indigo-200 bg-white/70 px-4 focus-within:border-violet-600";

const Wave = () => (
  <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full" aria-hidden>
    <path d="M0 15C190 100 330 35 520 50S800 85 950 50S1130 20 1200 35V80H0Z" fill="#6d28d9" opacity=".55" />
    <path d="M0 55C220 30 380 85 620 68S960 35 1200 65V80H0Z" fill="#7c3aed" opacity=".5" />
  </svg>
);

function HeroArt() {
  return (
    <svg viewBox="525 72 645 295" className="mx-auto w-full max-w-[700px]" role="group" aria-label="AI support robot with contact options">
      <defs>
        <radialGradient id="ct-body" cx=".35" cy=".25" r=".85"><stop stopColor="#fff" /><stop offset=".65" stopColor="#d9ddff" /><stop offset="1" stopColor="#7c80e8" /></radialGradient>
        <linearGradient id="ct-v" x2="1" y2="1"><stop stopColor="#8b6cff" /><stop offset="1" stopColor="#2f1aa8" /></linearGradient>
        <radialGradient id="ct-g"><stop stopColor="#8b3dff" stopOpacity=".85" /><stop offset="1" stopColor="#8b3dff" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="715" cy="240" rx="200" ry="150" fill="url(#ct-g)" opacity=".55" />
      <path d="M610 108C520 165 525 285 640 325M560 300C650 345 820 300 885 205" fill="none" stroke="#8b5cf6" strokeWidth="2.5" opacity=".7" />
      {/* body and arms */}
      <path d="M652 280Q715 248 778 280Q790 330 770 372H660Q640 330 652 280Z" fill="url(#ct-body)" />
      <path d="M650 290Q614 310 620 350M780 290Q815 310 812 350" fill="none" stroke="url(#ct-body)" strokeWidth="25" strokeLinecap="round" />
      <rect x="690" y="248" width="50" height="24" rx="10" fill="#5b55c8" />
      <circle cx="728" cy="307" r="25" fill="url(#ct-v)" stroke="#c7d2fe" strokeWidth="3" />
      <path d="M716 303v8M722 297v20M728 293v28M734 299v16M740 303v8" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
      {/* headset band, head, face */}
      <path d="M622 185C615 80 808 75 814 180" fill="none" stroke="#6366f1" strokeWidth="14" />
      <rect x="622" y="115" width="188" height="142" rx="66" fill="url(#ct-body)" />
      <rect x="648" y="145" width="142" height="90" rx="40" fill="#0d0a45" stroke="#6d6af0" strokeWidth="3" />
      <path d="M673 188q14-23 29 0M737 188q14-23 29 0M706 205q14 12 28 0" fill="none" stroke="#22d3ee" strokeWidth="7" strokeLinecap="round" />
      <rect x="596" y="162" width="38" height="70" rx="18" fill="url(#ct-v)" stroke="#a5b4fc" strokeWidth="3" />
      <rect x="800" y="158" width="34" height="68" rx="16" fill="url(#ct-v)" stroke="#a5b4fc" strokeWidth="3" />
      <path d="M816 224Q815 258 772 262" fill="none" stroke="#6366f1" strokeWidth="6" />
      <rect x="750" y="253" width="30" height="18" rx="9" fill="url(#ct-v)" />
      {/* speech bubble */}
      <path d="M807 87h47q23 0 23 24v16q0 24-23 24h-23l-22 14 4-15q-27-2-27-23v-16q0-24 21-24Z" fill="url(#ct-v)" stroke="#c4b5fd" strokeWidth="2" />
      {[813, 833, 853].map((x) => <circle key={x} cx={x} cy="119" r="6.5" fill="#fff" />)}
      {/* options panel */}
      <g transform="rotate(-2.5 1030 210)">
        <rect x="911" y="101" width="243" height="218" rx="18" fill="#2a1c8f" fillOpacity=".75" stroke="#a5a0ff" strokeWidth="2" />
        {PANEL.map(({ t, icon: Icon, href }, i) => (
          <a key={t} href={href}>
            <rect x="915" y={106 + i * 52} width="235" height="50" fill="transparent" />
            <Icon x={934} y={118 + i * 52} width={28} height={28} color="#e0e7ff" />
            <text x="978" y={137 + i * 52} fontSize="14" fontWeight="700" fill="#fff">{t}</text>
            {i < 3 && <path d={`M928 ${157 + i * 52}H1138`} stroke="#8b87e8" opacity=".6" />}
          </a>
        ))}
      </g>
    </svg>
  );
}

// Opens the visitor's email app with the message filled in.
function send(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const body = Array.from(new FormData(e.currentTarget), ([k, v]) => `${k}: ${v}`).join("\n");
  window.location.href = `mailto:${EMAIL}?subject=Website%20enquiry&body=${encodeURIComponent(body)}`;
}

export default function ContactPage() {
  return (
    <main className={`${inter.className} bg-page-backdrop min-h-screen overflow-x-hidden pb-6 text-[#0b1248]`}>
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
            <a href="#message" className={`${btn} hidden h-9 border border-indigo-900 px-5 sm:flex`}>Book a Demo</a>
            <Link href="#" className={`${btn} h-9 bg-blue-600 px-5 text-white`}>Get Started <ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </header>

      <section className={dark}>
        <Wave />
        <div className={`${wrap} relative grid items-center lg:grid-cols-[1fr_1.25fr]`}>
          <div className="py-8">
            <p className="inline-flex items-center gap-2 rounded-full bg-indigo-700/60 px-3.5 py-1.5 text-xs font-bold"><Headset className="size-4" />Contact &amp; Support</p>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight xl:text-[46px]">Get in Touch with<br /><span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-fuchsia-400 bg-clip-text text-transparent">AI WorksForce</span></h1>
            <p className="mt-3 max-w-[480px] text-sm leading-6 xl:text-base">Have a question, need support, or want to explore how AI can help your business? We’re here to help.</p>
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs">
              {["Product & Demo Support", "Technical Assistance", "Business Consultation"].map((t) => (
                <li key={t} className="flex items-center gap-2"><span className="grid size-4 place-items-center rounded-full bg-white text-violet-700"><Check className="size-3" strokeWidth={4} /></span>{t}</li>
              ))}
            </ul>
          </div>
          <HeroArt />
        </div>
      </section>

      <section className={`${wrap} grid items-start gap-5 pt-6 lg:grid-cols-[1.3fr_1fr]`}>
        <div>
          <h2 className="text-2xl font-extrabold xl:text-3xl">How Can We Help You?</h2>
          <p className="mt-2 max-w-[540px] text-sm leading-6">Choose the best way to reach us. Our team is ready to assist you with product queries, demos, implementation and support.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {HELP.map(({ t, d, icon: Icon, c, href }) => (
              <a key={t} href={href} className={`${card} flex min-h-[96px] items-center gap-4 p-3`}>
                <span className={`${c} grid size-16 shrink-0 place-items-center rounded-2xl`}><Icon className="size-9" /></span>
                <span className="flex-1"><b className="block text-sm xl:text-base">{t}</b><span className="text-xs leading-[18px] xl:text-[13px]">{d}</span></span>
                <ArrowRight className="size-5 shrink-0 text-violet-700" />
              </a>
            ))}
          </div>
        </div>

        <div id="message" className="shadow-brand-card rounded-3xl border border-indigo-100 bg-[var(--bg-lavender-tint)] p-6">
          <h2 className="text-2xl font-extrabold xl:text-3xl">Send Us a Message</h2>
          <p className="mt-1 text-sm leading-[21px]">Tell us about your requirement and our team will get back to you shortly.</p>
          <form onSubmit={send} className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
            {FIELDS.map(({ n, p, type, icon: Icon, req }) => (
              <label key={n} className={`${field} h-10`}><Icon className="size-4 shrink-0" /><input name={n} type={type} required={req} placeholder={p} aria-label={n} className="min-w-0 flex-1 bg-transparent outline-none" /></label>
            ))}
            <label className={`${field} h-10 sm:col-span-2`}>
              <Layers className="size-4 shrink-0" />
              <select name="Interested in" required defaultValue="" aria-label="Interested in" className="min-w-0 flex-1 bg-transparent outline-none">
                <option value="" disabled>I’m Interested In *</option>
                {["Product Demo", "AI Agents", "CRM", "Automation", "Technical Support", "Other"].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label className={`${field} items-start py-3 sm:col-span-2`}><MessageCircleMore className="size-4 shrink-0" /><textarea name="Message" required rows={4} placeholder="Your Message *" aria-label="Message" className="min-w-0 flex-1 resize-y bg-transparent outline-none" /></label>
            <button className={`${btn} bg-brand-gradient shadow-brand-btn h-12 text-sm text-white sm:col-span-2`}><Send className="size-4" />Send Message <ArrowRight className="size-4" /></button>
          </form>
        </div>
      </section>

      <section className={`${wrap} grid items-center gap-7 pt-8 md:grid-cols-2 lg:grid-cols-[1.35fr_1.1fr_1fr]`}>
        <div className="relative aspect-[425/227] overflow-hidden rounded-2xl">
          <Image src="/left-side-img.png" alt="AWFI office reception" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </div>
        <address className="space-y-2.5 text-sm not-italic lg:border-r lg:border-indigo-200 lg:pr-6">
          <h2 className="flex items-center gap-3 text-xl font-extrabold"><MapPin className="size-7 text-violet-600" />Our Office</h2>
          <b className="block">AWFI Intelligence Private Limited<br />(AI WorksForce)</b>
          <p className="flex items-center gap-3"><MapPin className="size-5 text-violet-600" />Jaipur, Rajasthan, India</p>
          <p className="flex items-center gap-3"><Clock className="size-5 text-violet-600" />Mon – Sat: 09:30 AM – 06:00 PM</p>
          <a href={`mailto:${EMAIL}`} className="flex items-center gap-3"><Mail className="size-5 text-violet-600" />{EMAIL}</a>
          <a href={`tel:${TEL}`} className="flex items-center gap-3"><Phone className="size-5 text-violet-600" />+91 96499 02001</a>
        </address>
        <div>
          <h2 className="mb-3 flex items-center gap-3 text-xl font-extrabold"><Layers className="size-7 text-violet-600" />Quick Support Links</h2>
          <ul className="space-y-2">
            {LINKS.map(({ t, icon: Icon, href }) => (
              <li key={t}><Link href={href} className={`${card} flex items-center gap-3 px-4 py-2 text-sm font-bold`}><Icon className="size-5 text-blue-700" /><span className="flex-1">{t}</span><ArrowRight className="size-4 text-violet-700" /></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${wrap} pt-8`}>
        <div className={`${dark} flex min-h-[150px] flex-col items-center gap-6 rounded-2xl p-6 md:flex-row md:px-12`}>
          <Wave />
          <Headset className="relative size-16 shrink-0 text-violet-300" />
          <h2 className="relative border-l border-white/20 pl-6 text-2xl font-extrabold leading-9">Need a Personalized<br />Demo or <span className="text-cyan-400">Expert Consultation?</span></h2>
          <p className="relative flex-1 text-sm leading-6 md:pl-6">Let’s discuss your business goals and show you how AWFI can help you achieve them with AI.</p>
          <a href="#message" className={`${btn} relative h-11 shrink-0 bg-white px-7 text-sm text-[#0b1248]`}>Book a Demo <ArrowRight className="size-4" /></a>
        </div>
      </section>
    </main>
  );
}