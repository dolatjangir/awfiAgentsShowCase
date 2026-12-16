
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Phone,
  MessageSquare,
  Users,
  BarChart3,
  Zap,
  ShieldCheck,
  Layers,
  Building2,
  GraduationCap,
  HeartPulse,
  ShoppingCart,
  BriefcaseBusiness,
  Settings,
  Database,
  Megaphone,
  Bot,
  CalendarDays,
  ClipboardList,
  Menu,
  X,
  PlayCircle,
  TrendingUp,
  Quote,
  Workflow,
  Headphones,
  Globe2,
  FileText,
  Mail,
} from "lucide-react";

const industries = [
  { name: "Real Estate", icon: Building2 },
  { name: "Recruitment", icon: Users },
  { name: "Education", icon: GraduationCap },
  { name: "Healthcare", icon: HeartPulse },
  { name: "eCommerce", icon: ShoppingCart },
  { name: "Consulting", icon: BriefcaseBusiness },
];

const agents = [
  {
    title: "AI Calling Agent",
    description: "Inbound & Outbound Calls",
    icon: Phone,
    color: "purple",
  },
  {
    title: "AI Chat Agent",
    description: "24/7 Support & Enquiries",
    icon: MessageSquare,
    color: "blue",
  },
  {
    title: "AI Sales Agent",
    description: "Lead Gen & Follow-ups",
    icon: Users,
    color: "green",
  },
  {
    title: "AI Research Agent",
    description: "Data, Insights & Reports",
    icon: BarChart3,
    color: "purple",
  },
  {
    title: "Workflow Automation",
    description: "Automate Repetitive Tasks",
    icon: Zap,
    color: "amber",
  },
];

const services = [
  {
    title: "AI Operations",
    description: "End-to-end business process automation",
    icon: Settings,
    color: "blue",
  },
  {
    title: "Lead Generation",
    description: "Find & qualify the right leads, 24/7",
    icon: Users,
    color: "purple",
  },
  {
    title: "Customer Operations",
    description: "24/7 support & engagement",
    icon: MessageSquare,
    color: "green",
  },
  {
    title: "AI Marketing",
    description: "Create, run & optimize campaigns",
    icon: Megaphone,
    color: "amber",
  },
  {
    title: "CRM Automation",
    description: "Sync, update & manage leads",
    icon: Database,
    color: "blue",
  },
  {
    title: "Business Intelligence",
    description: "Turn data into clear, actionable insights",
    icon: BarChart3,
    color: "purple",
  },
];

const workflows = [
  {
    title: "WhatsApp Leads → CRM",
    description: "Capture leads from WhatsApp and auto-create in CRM.",
    icon: MessageSquare,
    secondIcon: Users,
    color: "green",
    secondColor: "orange",
  },
  {
    title: "Form → Data Enrichment",
    description: "Collect form responses, enrich data and save to Sheets.",
    icon: FileText,
    secondIcon: Database,
    color: "purple",
    secondColor: "green",
  },
  {
    title: "AI Follow-up Emails",
    description: "Send personalized follow-ups and book meetings automatically.",
    icon: Mail,
    secondIcon: CalendarDays,
    color: "red",
    secondColor: "blue",
  },
];

const industryCards = [
  {
    title: "Real Estate",
    description: "Automate leads, site visit follow-ups & client support.",
    icon: Building2,
    symbol: "⌂",
  },
  {
    title: "Recruitment",
    description: "Source, screen & schedule candidates automatically.",
    icon: ClipboardList,
    symbol: "✦",
  },
  {
    title: "Education",
    description: "Handle enquiries, admissions & student support 24/7.",
    icon: GraduationCap,
    symbol: "◆",
  },
  {
    title: "Healthcare",
    description: "Appointment booking, reminders & support.",
    icon: HeartPulse,
    symbol: "♥",
  },
];

const testimonials = [
  {
    quote:
      "AI WorksForce helped us automate 70% of our lead handling. Our team now focuses on closing deals — not follow-ups.",
    name: "Rohit Sharma",
    role: "Business Owner, Real Estate",
    avatar: "RS",
  },
  {
    quote:
      "The AI agents are easy to set up, highly customizable and have improved our productivity across sales and support.",
    name: "Neha Verma",
    role: "Operations Head, Education",
    avatar: "NV",
  },
  {
    quote:
      "Our repetitive business processes are now automated. We can focus more on customers and business growth.",
    name: "Amit Mehta",
    role: "Business Director",
    avatar: "AM",
  },
];

function BrandLogo({ large = false }: { large?: boolean }) {
  return (
    <div className={`flex items-center ${large ? "gap-3" : "gap-2.5"}`}>
      <div
        className={`relative flex items-center justify-center font-black italic tracking-tighter text-brand-gradient ${
          large ? "text-6xl" : "text-[34px]"
        }`}
      >
        AW
      </div>
      {!large && (
        <span className="text-[21px] font-extrabold tracking-tight text-[#101944]">
          AI WorksForce
        </span>
      )}
    </div>
  );
}

export default function HeroSection() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [testimonial, setTestimonial] = useState(0);

  const nextTestimonial = () => {
    setTestimonial((current) => (current + 1) % testimonials.length);
  };

  const previousTestimonial = () => {
    setTestimonial(
      (current) => (current - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <main className="bg-page-backdrop min-h-screen overflow-hidden text-[#10183e]">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[70px] max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link href="/" className="shrink-0">
            <BrandLogo />
          </Link>

          <nav className="hidden items-center gap-1 xl:flex">
            <Link
              href="/"
              className="rounded-full bg-[#ecebff] px-5 py-2 text-sm font-bold text-[#3825df]"
            >
              Home
            </Link>

            {[
              ["AI Agents", "/ai-agents", true],
              ["Automations", "/automations", false],
              ["Use Cases", "/use-cases", true],
              ["Showcase", "/showcase", false],
              ["Resources", "/resources", true],
            ].map(([label, href, dropdown]) => (
              <Link
                key={String(label)}
                href={String(href)}
                className="flex items-center gap-1 rounded-full px-4 py-2 text-[13px] font-semibold text-slate-800 transition hover:bg-indigo-50 hover:text-indigo-600"
              >
                {label}
                {dropdown && <ChevronDown size={14} />}
              </Link>
            ))}
          </nav>

          <div className="hidden xl:block">
            <Link
              href="/contact"
              className="bg-brand-gradient shadow-brand-btn flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5"
            >
              Book a Demo <ArrowRight size={17} />
            </Link>
          </div>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="rounded-xl border border-indigo-100 p-2 text-indigo-700 xl:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenu && (
          <div className="absolute left-0 right-0 top-full border-t border-indigo-100 bg-white p-5 shadow-xl xl:hidden">
            <nav className="flex flex-col gap-2">
              {[
                ["Home", "/"],
                ["AI Agents", "/ai-agents"],
                ["Automations", "/automations"],
                ["Use Cases", "/use-cases"],
                ["Showcase", "/showcase"],
                ["Resources", "/resources"],
              ].map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setMobileMenu(false)}
                  className="rounded-lg px-4 py-3 text-sm font-semibold hover:bg-indigo-50"
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="bg-brand-gradient mt-2 rounded-xl px-4 py-3 text-center font-bold text-white"
              >
                Book a Demo
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative mx-auto max-w-[1500px] px-5 pb-8 pt-9 sm:px-8 lg:px-10 lg:pb-10 lg:pt-10">
        <div className="grid items-center gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Hero content */}
          <div className="relative z-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-[#e9eaff]/90 px-4 py-1.5 text-xs font-bold text-[#2723aa] shadow-sm">
              <Sparkles size={15} className="text-indigo-600" />
              AI Agents & Automation Platform
            </div>

            <h1 className="max-w-[720px] text-[38px] font-black leading-[1.08] tracking-[-1.8px] text-[#0c174a] sm:text-5xl lg:text-[clamp(44px,4.1vw,66px)]">
              Build Your AI Workforce.
              <br />
              Automate Operations.
              <br />
              <span className="text-brand-gradient">
                Scale Your Business.
              </span>
            </h1>

            <div className="ml-[30%] mt-1 hidden h-[5px] w-[220px] -rotate-3 rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 sm:block" />

            <p className="mt-5 max-w-[570px] text-[15px] leading-[1.65] text-slate-700 sm:text-base">
              Deploy intelligent AI agents and smart automations to handle
              sales, support, research and operations — 24/7, with precision.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="bg-brand-gradient shadow-brand-btn flex min-h-[48px] items-center justify-center gap-3 rounded-xl px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-1"
              >
                Book a Free Demo <ArrowRight size={19} />
              </Link>

              <Link
                href="/showcase"
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-white/80 px-6 py-3 text-sm font-bold text-slate-900 shadow-sm transition hover:border-indigo-400 hover:bg-indigo-50"
              >
                <PlayCircle size={20} />
                Watch Showcase
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[12px] font-medium text-slate-800 sm:text-[13px]">
              <span className="flex items-center gap-2">
                <Zap size={19} className="fill-indigo-600 text-indigo-600" />
                Live in Days
              </span>
              <span className="hidden h-4 w-px bg-indigo-200 sm:block" />
              <span className="flex items-center gap-2">
                <Layers size={19} className="text-blue-600" />
                100+ Ready Use Cases
              </span>
              <span className="hidden h-4 w-px bg-indigo-200 sm:block" />
              <span className="flex items-center gap-2">
                <ShieldCheck size={19} className="text-blue-600" />
                Secure & Scalable
              </span>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto flex w-full max-w-[620px] items-center justify-center lg:min-h-[360px]">
            <div className="absolute inset-8 rounded-full bg-indigo-300/20 blur-[80px]" />

            <div className="relative z-10 w-full">
              <Image
                src="/right-side-hero-img.png"
                alt="AI WorksForce intelligent AI robot"
                width={750}
                height={650}
                priority
                className="relative z-10 mx-auto h-auto max-h-[430px] w-full object-contain drop-shadow-[0_20px_30px_rgba(79,70,229,0.18)]"
              />
            </div>

            {/* Floating agent cards */}
            {/* <div className="absolute right-0 top-[4%] z-20 hidden w-[195px] flex-col gap-2.5 sm:flex lg:-right-2">
              {agents.map((agent) => {
                const Icon = agent.icon;
                return (
                  <div
                    key={agent.title}
                    className="flex items-center gap-3 rounded-2xl border border-white bg-white/95 p-3 shadow-brand-card backdrop-blur-md transition hover:-translate-x-2"
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        agent.color === "purple"
                          ? "bg-purple-100 text-purple-700"
                          : agent.color === "blue"
                            ? "bg-blue-100 text-blue-700"
                            : agent.color === "green"
                              ? "bg-emerald-100 text-emerald-600"
                              : "bg-orange-100 text-orange-600"
                      }`}
                    >
                      <Icon size={21} fill="currentColor" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[12px] font-extrabold text-slate-900">
                        {agent.title}
                      </p>
                      <p className="text-[10px] leading-4 text-slate-600">
                        {agent.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div> */}
          </div>
        </div>
      </section>

      {/* TRUSTED INDUSTRIES */}
      <section className="relative z-20 mx-auto -mt-1 max-w-[1450px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-center justify-between gap-5 rounded-full border border-indigo-100 bg-white/85 px-6 py-4 shadow-[0_8px_25px_rgba(79,70,229,0.08)] backdrop-blur-xl lg:flex-row lg:gap-3 lg:px-10">
          <div className="text-center text-sm font-extrabold leading-tight text-[#111a49] lg:text-left">
            Trusted by <span className="text-brand-gradient">500+</span>
            <br className="hidden lg:block" /> Growing Businesses
          </div>

          <div className="hidden h-10 w-px bg-indigo-200 lg:block" />

          <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-4 lg:justify-between">
            {industries.map((industry) => {
              const Icon = industry.icon;
              return (
                <div
                  key={industry.name}
                  className="flex items-center gap-2 whitespace-nowrap text-[12px] font-bold text-slate-800"
                >
                  <Icon size={22} className="text-indigo-700" strokeWidth={2.5} />
                  {industry.name}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PLATFORM SECTION */}
      <section className="relative mx-auto max-w-[1450px] px-5 pb-8 pt-12 sm:px-8 lg:px-10 lg:pt-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative z-10">
            <span className="inline-flex rounded-full bg-[#e9eaff] px-4 py-1 text-[11px] font-extrabold uppercase tracking-wide text-indigo-700">
              Our Platform
            </span>

            <h2 className="mt-4 max-w-[560px] text-3xl font-black leading-[1.12] tracking-tight text-[#10183e] sm:text-4xl lg:text-[42px]">
              A Complete <span className="text-brand-gradient">AI Workforce</span>
              <br className="hidden sm:block" /> for Your Business
            </h2>

            <p className="mt-3 max-w-[490px] text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              Combine AI Agents and intelligent automations to run your sales,
              support, and operations — all in one platform.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.title}
                    className="group flex min-h-[68px] items-center gap-3 rounded-2xl border border-indigo-100/80 bg-white/65 p-3 transition hover:-translate-y-1 hover:bg-white hover:shadow-brand-card"
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        service.color === "purple"
                          ? "bg-purple-100 text-purple-700"
                          : service.color === "blue"
                            ? "bg-blue-100 text-blue-700"
                            : service.color === "green"
                              ? "bg-emerald-100 text-emerald-600"
                              : "bg-orange-100 text-orange-600"
                      }`}
                    >
                      <Icon size={22} fill="currentColor" />
                    </div>
                    <div>
                      <h3 className="text-[11px] font-extrabold text-slate-900">
                        {service.title}
                      </h3>
                      <p className="mt-0.5 text-[10px] leading-[1.4] text-slate-600">
                        {service.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Platform orbit illustration */}
          <div className="relative mx-auto flex min-h-[350px] w-full max-w-[540px] items-center justify-center sm:min-h-[420px]">
            <div className="absolute inset-10 rounded-full border border-dashed border-indigo-300/80" />
            <div className="absolute inset-16 rounded-full border border-indigo-200/50" />
            <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(99,102,241,0.10),transparent_65%)]" />

            <div className="absolute left-1/2 top-1/2 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-gradient-to-br from-indigo-500 via-blue-600 to-purple-700 shadow-[0_0_50px_rgba(79,70,229,0.45)] sm:h-40 sm:w-40">
              <div className="absolute inset-2 rounded-full border border-white/30" />
                           <img src="/awfi-logo.png" className="h-full w-full object-contain" />

            </div>

            {[
              {
                title: "AI Calling Agent",
                icon: Phone,
                position: "left-1/2 top-0 -translate-x-1/2",
                color: "purple",
              },
              {
                title: "CRM Automation",
                icon: Database,
                position: "left-0 top-[20%]",
                color: "green",
              },
              {
                title: "AI Chat Agent",
                icon: MessageSquare,
                position: "right-0 top-[20%]",
                color: "blue",
              },
              {
                title: "Workflow Automation",
                icon: Zap,
                position: "left-0 bottom-[20%]",
                color: "orange",
              },
              {
                title: "AI Sales Agent",
                icon: Users,
                position: "right-0 bottom-[20%]",
                color: "green",
              },
              {
                title: "AI Research Agent",
                icon: BarChart3,
                position: "left-1/2 bottom-0 -translate-x-1/2",
                color: "purple",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`absolute ${item.position} z-10 flex max-w-[155px] items-center gap-2 rounded-2xl border border-white bg-white/95 px-3 py-2.5 shadow-brand-card`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      item.color === "purple"
                        ? "bg-purple-100 text-purple-700"
                        : item.color === "green"
                          ? "bg-emerald-100 text-emerald-600"
                          : item.color === "blue"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-orange-100 text-orange-600"
                    }`}
                  >
                    <Icon size={20} />
                  </div>
                  <span className="text-[10px] font-extrabold leading-tight text-slate-900 sm:text-[11px]">
                    {item.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AUTOMATION SHOWCASE */}
      <section className="mx-auto max-w-[1450px] px-5 py-3 sm:px-8 lg:px-10">
        <div className="rounded-[35px] bg-showcase-surface p-5 shadow-[0_15px_50px_rgba(79,70,229,0.07)] sm:p-7 lg:p-8">
          <div className="grid items-center gap-5 lg:grid-cols-[1.12fr_2fr]">
            <div>
              <span className="inline-flex rounded-full bg-gradient-to-r from-purple-100 to-indigo-100 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wide text-indigo-700">
                Automation Showcase
              </span>

              <h2 className="mt-3 text-2xl font-black leading-[1.1] tracking-tight text-[#11183f] sm:text-3xl">
                Real Automations.
                <br />
                Real <span className="text-brand-gradient">Business Impact.</span>
              </h2>

              <p className="mt-2 max-w-[330px] text-[13px] leading-relaxed text-slate-700">
                Explore ready-to-use AI automations that save time, reduce
                costs and drive growth.
              </p>

              <Link
                href="/automations"
                className="bg-brand-gradient mt-4 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white shadow-brand-btn transition hover:-translate-y-1"
              >
                Explore All Automations <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {workflows.map((workflow) => {
                const FirstIcon = workflow.icon;
                const SecondIcon = workflow.secondIcon;
                return (
                  <div
                    key={workflow.title}
                    className="flex min-h-[165px] flex-col justify-between rounded-[20px] border border-indigo-100 bg-white p-4 shadow-[0_8px_20px_rgba(79,70,229,0.07)] transition hover:-translate-y-1 hover:shadow-brand-card"
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-center gap-3">
                        <div
                          className={`flex h-12 w-12 items-center justify-center ${
                            workflow.color === "green"
                              ? "text-emerald-500"
                              : workflow.color === "purple"
                                ? "text-purple-700"
                                : "text-red-500"
                          }`}
                        >
                          <FirstIcon size={39} strokeWidth={2.3} />
                        </div>
                        <ArrowRight size={24} className="text-indigo-600" />
                        <div
                          className={`flex h-12 w-12 items-center justify-center ${
                            workflow.secondColor === "orange"
                              ? "text-orange-600"
                              : workflow.secondColor === "green"
                                ? "text-emerald-600"
                                : "text-blue-600"
                          }`}
                        >
                          <SecondIcon size={37} strokeWidth={2.3} />
                        </div>
                      </div>

                      <h3 className="text-center text-[13px] font-extrabold text-slate-900">
                        {workflow.title}
                      </h3>
                      <p className="mt-1 text-center text-[11px] leading-[1.45] text-slate-600">
                        {workflow.description}
                      </p>
                    </div>

                    <Link
                      href="/automations"
                      className="mt-3 flex items-center justify-center gap-2 rounded-full bg-indigo-50 py-2 text-[11px] font-bold text-indigo-700 transition hover:bg-indigo-100"
                    >
                      View Workflow <ArrowRight size={14} />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="mx-auto max-w-[1370px] px-5 py-3 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 gap-4 rounded-full border border-indigo-100 bg-white/80 px-5 py-5 shadow-[0_8px_25px_rgba(79,70,229,0.09)] sm:grid-cols-4 sm:px-8">
          {[
            { value: "500+", label: "Automations Deployed", icon: Users },
            { value: "50+", label: "AI Agents Built", icon: Bot },
            { value: "20+", label: "Industries Served", icon: Building2 },
            { value: "3.2×", label: "Avg. Productivity Gain", icon: TrendingUp },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`flex items-center justify-center gap-3 ${
                  index === 1 || index === 3
                    ? ""
                    : "sm:border-r sm:border-indigo-200"
                }`}
              >
                <Icon
                  size={36}
                  strokeWidth={2.5}
                  className="shrink-0 text-indigo-600"
                />
                <div>
                  <p className="text-2xl font-black leading-none text-[#11183f] sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[10px] font-medium text-slate-700 sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* INDUSTRY SECTION */}
      <section className="mx-auto max-w-[1450px] px-5 pb-6 pt-5 sm:px-8 lg:px-10">
        <h2 className="mb-3 text-center text-2xl font-black tracking-tight text-[#10183e] sm:text-3xl">
          Built for <span className="text-brand-gradient">Every Industry</span>
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {industryCards.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <Link
                href="/use-cases"
                key={industry.title}
                className="group relative flex min-h-[105px] items-center justify-between overflow-hidden rounded-[25px] border border-white bg-gradient-to-br from-[#e9eaff] to-[#f3f4ff] p-4 transition hover:-translate-y-1 hover:shadow-brand-card"
              >
                <div className="relative z-10 max-w-[68%]">
                  <h3 className="text-[13px] font-extrabold text-slate-900">
                    {industry.title}
                  </h3>
                  <p className="mt-1 text-[10px] leading-[1.5] text-slate-700">
                    {industry.description}
                  </p>
                </div>

                <div
                  className={`relative flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-2xl transition group-hover:scale-110 ${
                    index === 0
                      ? "text-blue-600"
                      : index === 1
                        ? "text-purple-600"
                        : index === 2
                          ? "text-indigo-600"
                          : "text-pink-600"
                  }`}
                >
                  <Icon size={55} strokeWidth={1.7} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative mx-auto max-w-[1450px] px-5 pb-7 pt-1 sm:px-8 lg:px-10">
        <div className="grid items-center gap-5 lg:grid-cols-[1fr_170px_1fr]">
          <div className="relative rounded-[35px] border border-indigo-50 bg-white/65 p-5 shadow-sm sm:p-6">
            <Quote
              size={25}
              fill="currentColor"
              className="mb-2 text-indigo-600"
            />
            <p className="text-[12px] leading-[1.65] text-slate-900 sm:text-[13px]">
              {testimonials[testimonial].quote}
            </p>
            <div className="mt-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-200 to-purple-300 text-xs font-black text-indigo-800">
                  {testimonials[testimonial].avatar}
                </div>
                <div>
                  <p className="text-[11px] font-extrabold text-slate-900">
                    {testimonials[testimonial].name}
                  </p>
                  <p className="text-[9px] text-slate-600">
                    {testimonials[testimonial].role}
                  </p>
                </div>
              </div>
              <div className="whitespace-nowrap text-[13px] tracking-tight text-amber-400">
                ★★★★★
              </div>
            </div>
          </div>

          <div className="relative hidden flex-col items-center justify-center lg:flex">
            <div className="flex h-36 w-36 items-center justify-center rounded-full border border-indigo-100 bg-white shadow-[0_15px_35px_rgba(79,70,229,0.17)]">
                                        <img src="/awfi-logo.png" className="h-full w-full object-contain" />

            </div>
            <div className="mt-3 flex gap-2">
              {testimonials.map((item, index) => (
                <button
                  key={item.name}
                  onClick={() => setTestimonial(index)}
                  aria-label={`Show testimonial ${index + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    testimonial === index
                      ? "w-7 bg-indigo-600"
                      : "w-2.5 bg-indigo-200"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="relative rounded-[35px] border border-indigo-50 bg-white/65 p-5 shadow-sm sm:p-6">
            <Quote
              size={25}
              fill="currentColor"
              className="mb-2 text-indigo-600"
            />
            <p className="text-[12px] leading-[1.65] text-slate-900 sm:text-[13px]">
              {testimonials[(testimonial + 1) % testimonials.length].quote}
            </p>
            <div className="mt-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-pink-100 to-indigo-200 text-xs font-black text-indigo-800">
                  {testimonials[(testimonial + 1) % testimonials.length].avatar}
                </div>
                <div>
                  <p className="text-[11px] font-extrabold text-slate-900">
                    {testimonials[(testimonial + 1) % testimonials.length].name}
                  </p>
                  <p className="text-[9px] text-slate-600">
                    {testimonials[(testimonial + 1) % testimonials.length].role}
                  </p>
                </div>
              </div>
              <div className="whitespace-nowrap text-[13px] tracking-tight text-amber-400">
                ★★★★★
              </div>
            </div>
          </div>
        </div>

        {/* Mobile testimonial controls */}
        <div className="mt-4 flex items-center justify-center gap-4 lg:hidden">
          <button
            onClick={previousTestimonial}
            aria-label="Previous testimonial"
            className="rounded-full bg-white p-2 shadow-md"
          >
            <ChevronLeft size={20} />
          </button>
          {testimonials.map((item, index) => (
            <button
              key={item.name}
              onClick={() => setTestimonial(index)}
              aria-label={`Show testimonial ${index + 1}`}
              className={`h-2.5 rounded-full ${
                testimonial === index ? "w-6 bg-indigo-600" : "w-2.5 bg-indigo-200"
              }`}
            />
          ))}
          <button
            onClick={nextTestimonial}
            aria-label="Next testimonial"
            className="rounded-full bg-white p-2 shadow-md"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Desktop testimonial controls */}
        <div className="absolute left-0 top-1/2 hidden -translate-x-1/2 lg:block">
          <button
            onClick={previousTestimonial}
            aria-label="Previous testimonial"
            className="rounded-full bg-white p-3 text-indigo-700 shadow-lg transition hover:scale-110"
          >
            <ChevronLeft size={22} />
          </button>
        </div>
        <div className="absolute right-0 top-1/2 hidden translate-x-1/2 lg:block">
          <button
            onClick={nextTestimonial}
            aria-label="Next testimonial"
            className="rounded-full bg-white p-3 text-indigo-700 shadow-lg transition hover:scale-110"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-[1500px] px-5 pb-6 sm:px-8 lg:px-10">
        <div className="relative overflow-hidden rounded-[32px] bg-cta-banner px-6 py-8 text-white shadow-[0_15px_40px_rgba(79,70,229,0.25)] sm:px-10 lg:px-14">
          <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full border border-white/20" />
          <div className="pointer-events-none absolute -bottom-32 left-20 h-72 w-72 rounded-full border border-white/15" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_50%,rgba(255,255,255,0.16),transparent_35%)]" />

          <div className="relative z-10 grid items-center gap-5 lg:grid-cols-[0.95fr_1fr_auto]">
            <h2 className="text-3xl font-black leading-[1.1] tracking-tight sm:text-4xl">
              Ready to Build Your
              <br />
              AI Workforce?
            </h2>

            <div className="border-l border-white/40 pl-5">
              <p className="max-w-[360px] text-sm leading-relaxed text-white/95">
                Book a personalized demo and see how AI Agents and Automations
                can work for your business.
              </p>
            </div>

            <Link
              href="/contact"
              className="flex items-center justify-center gap-3 whitespace-nowrap rounded-full bg-white px-6 py-4 text-sm font-extrabold text-indigo-900 shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
            >
              <CalendarDays size={19} />
              Book a Free Demo
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
