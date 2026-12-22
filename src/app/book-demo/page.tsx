"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight, BarChart3, Building2, CalendarDays, Check, ChevronDown, ChevronLeft,
  ChevronRight, Clock, Layers, Mail, Phone, ShieldCheck, Target, User, type LucideIcon,
} from "lucide-react";

const NAV = ["Product", "AI Agents", "CRM", "Automation", "Solutions", "Resources", "Pricing"];
const NO_MENU = ["CRM", "Pricing"];
const SLOTS = ["11:00 AM – 11:30 AM", "12:00 PM – 12:30 PM", "03:00 PM – 03:30 PM", "04:00 PM – 04:30 PM", "05:00 PM – 05:30 PM"];
const INDUSTRIES = ["Real Estate", "Healthcare", "Education", "E-commerce", "Finance", "IT & Software", "Other"];
const FEATURES: [LucideIcon, string, string][] = [
  [Target, "Live Workflow Walkthrough", "See how our AI Agents and automations work."],
  [User, "Use Cases for Your Business", "Explore real setups for your industry."],
  [BarChart3, "Expected Results & ROI", "Understand the impact and potential outcomes."],
  [Layers, "Q&A with Our Experts", "Get answers to your specific requirements."],
];
const FIELDS: [string, string, string, string, LucideIcon][] = [
  ["name", "Your Name", "Enter your name", "text", User],
  ["email", "Work Email", "Enter your work email", "email", Mail],
  ["phone", "Phone Number", "Enter your phone number", "tel", Phone],
  ["company", "Company Name", "Enter your company name", "text", Building2],
];
const box = "h-11 w-full rounded-lg border border-(--border-subtle) bg-white/80 pl-12 pr-3 text-sm outline-none focus:border-(--brand-indigo) focus:ring-2 focus:ring-indigo-200";
const icon = "pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-(--text-muted)";
const Req = () => <span className="text-red-600"> *</span>;

export default function BookDemoPage() {
  const [view, setView] = useState(new Date(2026, 11, 1));
  const [date, setDate] = useState<Date | null>(null);
  const [today, setToday] = useState<Date | null>(null);
  const [slot, setSlot] = useState(SLOTS[2]);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  // Set on the client to avoid hydration mismatch
  useEffect(() => {
    const now = new Date();
    const t = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const next = new Date(t);
    next.setDate(t.getDate() + 1);
    setToday(t);
    setDate(next);
    setView(new Date(next.getFullYear(), next.getMonth(), 1));
  }, []);

  const y = view.getFullYear();
  const m = view.getMonth();
  const start = new Date(y, m, 1).getDay();
  const cells = Math.ceil((start + new Date(y, m + 1, 0).getDate()) / 7) * 7;
  const days = Array.from({ length: cells }, (_, i) => new Date(y, m, i - start + 1));

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!date) return setStatus("Please select a date.");
    const form = e.currentTarget;
    setSending(true);
    setStatus("");
    try {
      const res = await fetch("/api/book-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), date: date.toDateString(), slot }),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("Demo request sent. Our team will contact you.");
    } catch {
      setStatus("Could not book your demo. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="bg-page-backdrop relative isolate min-h-screen overflow-hidden">
      {/* Background glows and waves */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-1/3 size-[32rem] rounded-full bg-violet-300/30 blur-3xl" />
        <div className="absolute -right-40 bottom-0 size-[34rem] rounded-full bg-blue-300/30 blur-3xl" />
        <svg className="absolute bottom-0 h-3/5 w-full" viewBox="0 0 1440 600" preserveAspectRatio="none">
          <path d="M0 80C220 60 300 300 620 300S1100 120 1440 260V600H0Z" fill="#818cf8" opacity=".12" />
          <path d="M0 330C300 220 520 520 900 450S1300 300 1440 380V600H0Z" fill="#60a5fa" opacity=".13" />
        </svg>
      </div>

      <header className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-3 lg:px-16">
        <Link href="/" className="flex items-center gap-2">
          <span aria-hidden className="flex h-11 items-center gap-1">
            {["h-4", "h-7", "h-11", "h-8", "h-4"].map((h, i) => <i key={i} className={`bg-brand-gradient w-1 rounded-full ${h}`} />)}
          </span>
          <span className="leading-tight">
            <b className="block text-2xl font-extrabold">AWFI</b>
            <span className="text-sm font-bold">AI WorksForce</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-9 text-sm font-semibold xl:flex">
          {NAV.map((n) => (
            <Link key={n} href={`/${n.toLowerCase().replace(" ", "-")}`} className="flex items-center gap-1 hover:text-(--brand-purple)">
              {n}{!NO_MENU.includes(n) && <ChevronDown className="size-4" />}
            </Link>
          ))}
        </nav>
        <div className="flex gap-3 text-sm font-semibold">
          <a href="#book" className="hidden rounded-xl border border-slate-900 px-6 py-3 sm:block">Book a Demo</a>
          <Link href="/get-started" className="bg-brand-gradient shadow-brand-btn flex items-center gap-2 rounded-xl px-5 py-3 text-white">Get Started <ArrowRight className="size-4" /></Link>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 pb-10 pt-8 lg:grid-cols-[1.18fr_1fr] lg:px-16">
        <section className="min-w-0">
          {/* <span className="inline-flex items-center gap-3 rounded-full bg-(--bg-lavender-pill) px-4 py-2 text-sm font-bold">
            <CalendarDays className="size-5 text-(--brand-purple)" /> Book a Live Demo
          </span> */}
          <h1 className="mt-2 text-4xl font-bold  text-[#07072e] xl:text-5xl">
            See AWFI in Action<br />in a <span className="text-brand-gradient">Live, Personalized Demo</span>
          </h1>
          <p className="mt-2 max-w-2xl text-lg leading-normal">
            Explore how AWFI’s AI Agents, Automations and CRM can help you find, engage and convert more leads — live with our team.
          </p>
          <Image src="/book-demo-img.png" alt="AWFI AI assistant beside the lead generation dashboard" width={1400} height={700} priority className="mx-auto mt-4 h-auto w-full" />

          <div className="my-5 flex items-center gap-5">
            <hr className="flex-1 border-(--border-lavender)" />
            <h2 className="text-center text-xl font-extrabold">What You’ll See in the Demo</h2>
            <hr className="flex-1 border-(--border-lavender)" />
          </div>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {FEATURES.map(([Icon, title, text]) => (
              <li key={title} className="shadow-brand-card rounded-2xl border border-white bg-white/70 p-4">
                <Icon className="size-8 text-(--brand-purple)" />
                <h3 className="mt-3 text-[15px] font-bold leading-snug">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-(--text-secondary)">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <form id="book" onSubmit={submit} className="shadow-brand-card h-fit min-w-0 rounded-3xl border border-(--border-glass) bg-(--bg-surface-glass) p-5 backdrop-blur sm:p-8">
          <div className="flex gap-4">
            <CalendarDays className="size-12 shrink-0 text-(--brand-blue)" />
            <div>
              <h2 className="text-3xl font-extrabold">Book Your Demo</h2>
              <p className="mt-1 text-sm leading-relaxed">Fill in a few details and choose a convenient time. Our team will give you a personalized demo of AWFI.</p>
            </div>
          </div>

          <div className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {FIELDS.map(([name, label, hint, type, Icon]) => (
              <label key={name} className="text-sm font-bold">
                {label}<Req />
                <span className="relative mt-1 block font-normal">
                  <Icon className={icon} />
                  <input name={name} type={type} required placeholder={hint} className={box} />
                </span>
              </label>
            ))}
            <label className="text-sm font-bold sm:col-span-2">
              Business Type / Industry<Req />
              <span className="relative mt-1 block font-normal">
                <Layers className={icon} />
                <select name="industry" required defaultValue="" className={`${box} appearance-none`}>
                  <option value="" disabled>Select your industry</option>
                  {INDUSTRIES.map((i) => <option key={i}>{i}</option>)}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-3 size-5" />
              </span>
            </label>
          </div>

          <p className="mb-3 mt-5 text-sm font-bold">Select a Date &amp; Time<Req /></p>
          <div className="grid gap-4 sm:grid-cols-[1.3fr_1fr]">
            <div className="rounded-xl border border-(--border-subtle) bg-white/80 p-3">
              <div className="mb-3 flex items-center justify-between text-sm font-bold">
                <button type="button" aria-label="Previous month" onClick={() => setView(new Date(y, m - 1, 1))}><ChevronLeft className="size-5" /></button>
                {view.toLocaleString("en-US", { month: "long", year: "numeric" })}
                <button type="button" aria-label="Next month" onClick={() => setView(new Date(y, m + 1, 1))}><ChevronRight className="size-5" /></button>
              </div>
              <div className="grid grid-cols-7 place-items-center gap-y-1 text-xs font-medium">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <span key={d}>{d}</span>)}
                {days.map((d) => {
                  const active = date?.toDateString() === d.toDateString();
                  const off = d.getMonth() !== m || (today !== null && d < today);
                  return (
                    <button key={d.toISOString()} type="button" disabled={off} aria-pressed={active} aria-label={d.toDateString()} onClick={() => setDate(d)}
                      className={`size-8 rounded-full ${active ? "bg-brand-gradient text-white" : off ? "text-slate-300" : "hover:bg-indigo-100"}`}>
                      {d.getDate()}
                    </button>
                  );
                })}
              </div>
            </div>
            <fieldset className="shadow-brand-card rounded-xl bg-white/80 p-3">
              <p className="mb-3 flex items-center gap-2 text-sm font-bold"><Clock className="size-5 text-(--brand-blue)" /> Available Time Slots</p>
              <div className="space-y-2">
                {SLOTS.map((s) => (
                  <button key={s} type="button" aria-pressed={slot === s} onClick={() => setSlot(s)}
                    className={`flex h-8 w-full items-center justify-center gap-2 rounded-lg border text-xs font-semibold ${slot === s ? "border-(--brand-blue) bg-blue-50 text-blue-800" : "border-(--border-subtle)"}`}>
                    {s}{slot === s && <Check className="size-4" />}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>

          <button disabled={sending} className="bg-brand-gradient shadow-brand-btn mt-8 flex h-13 w-full items-center justify-center gap-3 rounded-xl text-lg font-bold text-white disabled:opacity-60">
            <CalendarDays className="size-6" /> {sending ? "Booking…" : "Book a Demo Now"} <ArrowRight className="size-6" />
          </button>
          <p role="status" className="mt-2 text-center text-sm font-semibold empty:hidden">{status}</p>
          <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-(--text-secondary)">
            <ShieldCheck className="size-4 shrink-0" /> Your information is secure and will only be used to schedule the demo.
          </p>
        </form>
      </div>
    </main>
  );
}