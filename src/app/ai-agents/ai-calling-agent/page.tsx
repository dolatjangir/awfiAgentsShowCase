"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  AudioLines,
  BarChart3,
  BriefcaseBusiness,
  Building2,
  CalendarCheck2,
  Clock,
  Database,
  Globe,
  GraduationCap,
  HeartPulse,
  Languages,
  Mic,
  Pause,
  Phone,
  PhoneCall,
  PhoneOutgoing,
  Play,
  PlayCircle,
  RefreshCw,
  Rocket,
  Settings,
  ShoppingCart,
  SlidersHorizontal,
  UserCheck,
  Users,
  Volume2,
  X,
  Zap,
} from "lucide-react";
import HowItWorks from "@/components/calling-agent/HowItWorks";

const industriesStrip = [
  { name: "Real Estate", icon: Building2 },
  { name: "Recruitment", icon: Users },
  { name: "Education", icon: GraduationCap },
  { name: "Healthcare", icon: HeartPulse },
  { name: "eCommerce", icon: ShoppingCart },
  { name: "Consulting", icon: BriefcaseBusiness },
];

const conversationCards = [
  {
    title: "Inbound Call Handling",
    description:
      "Answer customer calls, resolve queries, share information and capture leads automatically.",
    icon: PhoneCall,
    tintBg: "bg-[#ede9fe]",
    tintFg: "text-[#6d28d9]",
  },
  {
    title: "Outbound Lead Follow-ups",
    description:
      "Automatically call new leads, nurture them with personalized conversations and drive conversions.",
    icon: PhoneOutgoing,
    tintBg: "bg-[#dbeafe]",
    tintFg: "text-[#2563eb]",
  },
  {
    title: "Smart Call Qualification",
    description:
      "Ask relevant questions, understand customer intent, qualify leads and share them with your team or CRM.",
    icon: UserCheck,
    tintBg: "bg-[#e0e7ff]",
    tintFg: "text-[#4338ca]",
  },
];




const capabilityCards = [
  {
    title: "Human-like Voice",
    description: "Natural, clear and brand-aligned voices.",
    icon: Mic,
    tintBg: "bg-[#ede9fe]",
    tintFg: "text-[#6d28d9]",
  },
  {
    title: "Multi-language",
    description: "Hindi, English & Hinglish support.",
    icon: Globe,
    tintBg: "bg-[#dbeafe]",
    tintFg: "text-[#2563eb]",
  },
  {
    title: "Always Available",
    description: "Handle calls 24/7, without any breaks.",
    icon: RefreshCw,
    tintBg: "bg-[#dbeafe]",
    tintFg: "text-[#2563eb]",
  },
  {
    title: "Real-time Response",
    description: "Low-latency, natural conversations.",
    icon: Zap,
    tintBg: "bg-[#fef3c7]",
    tintFg: "text-[#f59e0b]",
  },
  {
    title: "CRM Integration",
    description: "Sync leads, calls and conversation data.",
    icon: Database,
    tintBg: "bg-[#dcfce7]",
    tintFg: "text-[#16a34a]",
  },
  {
    title: "Appointment Booking",
    description: "Book and manage appointments automatically.",
    icon: CalendarCheck2,
    tintBg: "bg-[#ede9fe]",
    tintFg: "text-[#6d28d9]",
  },
  {
    title: "Call Analytics",
    description: "Call logs, summaries and performance reports.",
    icon: BarChart3,
    tintBg: "bg-[#e0e7ff]",
    tintFg: "text-[#4f46e5]",
  },
  {
    title: "Custom Workflows",
    description: "Configure scripts, flows and business rules.",
    icon: SlidersHorizontal,
    tintBg: "bg-[#e0e7ff]",
    tintFg: "text-[#4338ca]",
  },
];

const setupSteps = [
  {
    title: "1. Configure",
    description: "Set your business details, call goals and use case.",
    icon: Settings,
    tintBg: "bg-[#ede9fe]",
    tintFg: "text-[#7c3aed]",
  },
  {
    title: "2. Build & Train",
    description: "Add your call script, FAQs and knowledge base.",
    icon: Mic,
    tintBg: "bg-[#dbeafe]",
    tintFg: "text-[#2563eb]",
  },
  {
    title: "3. Integrate",
    description: "Connect with your CRM, telephony and workflows.",
    icon: Phone,
    tintBg: "bg-[#dcfce7]",
    tintFg: "text-[#22c55e]",
  },
  {
    title: "4. Go Live",
    description:
      "Start handling calls, generating leads and booking appointments.",
    icon: Rocket,
    tintBg: "bg-[#ede9fe]",
    tintFg: "text-[#7c3aed]",
  },
];

const industryUseCases = [
  {
    title: "Real Estate",
    description: "Lead calling, site visit scheduling & follow-ups.",
    icon: Building2,
    tintBg: "bg-[#dbeafe]",
    tintFg: "text-[#2563eb]",
  },
  {
    title: "Recruitment",
    description: "Candidate screening & interview scheduling.",
    icon: Users,
    tintBg: "bg-[#ede9fe]",
    tintFg: "text-[#7c3aed]",
  },
  {
    title: "Education",
    description: "Student enquiry & admission support.",
    icon: GraduationCap,
    tintBg: "bg-[#e0e7ff]",
    tintFg: "text-[#4f46e5]",
  },
  {
    title: "Healthcare",
    description: "Appointment booking & patient follow-ups.",
    icon: HeartPulse,
    tintBg: "bg-[#ede9fe]",
    tintFg: "text-[#7c3aed]",
  },
  {
    title: "eCommerce",
    description: "Order updates & customer support.",
    icon: ShoppingCart,
    tintBg: "bg-[#ede9fe]",
    tintFg: "text-[#6d28d9]",
  },
  {
    title: "Consulting",
    description: "Client outreach & meeting scheduling.",
    icon: BriefcaseBusiness,
    tintBg: "bg-[#dbeafe]",
    tintFg: "text-[#2563eb]",
  },
];

const sampleScripts = [
  {
    industry: "Real Estate",
    language: "English + Hinglish",
    duration: "00:24",
    lines: [
      {
        speaker: "AI Agent",
        text: "Namaste! Calling regarding your 3 BHK apartment enquiry. Would you like pricing and floor plans?",
      },
      {
        speaker: "Customer",
        text: "Yes, please share the starting price and book a site visit for Friday morning.",
      },
      {
        speaker: "AI Agent",
        text: "Done! Your site visit is scheduled for Friday, 10:30 AM and details have been sent to your WhatsApp.",
      },
    ],
  },
  {
    industry: "Healthcare",
    language: "English",
    duration: "00:22",
    lines: [
      {
        speaker: "AI Agent",
        text: "Hello! Calling from CarePlus Clinic to confirm your appointment tomorrow.",
      },
      {
        speaker: "Customer",
        text: "Could we move it to Friday at 10:30 AM?",
      },
      {
        speaker: "AI Agent",
        text: "Your appointment has been rescheduled to Friday, 10:30 AM. You will receive an SMS confirmation shortly.",
      },
    ],
  },
];

export default function AiCallingAgent() {
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState("Real Estate");
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeLine, setActiveLine] = useState(0);

  const activeScript =
    sampleScripts.find((s) => s.industry === selectedIndustry) ||
    sampleScripts[0];

  useEffect(() => {
    if (!voiceModalOpen) {
      setIsPlaying(false);
      setActiveLine(0);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    }
  }, [voiceModalOpen]);

  useEffect(() => {
    if (!isPlaying) return;
    const line = activeScript.lines[activeLine];
    if (typeof window !== "undefined" && "speechSynthesis" in window && line) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(line.text);
      utterance.rate = 1.02;
      utterance.pitch = line.speaker === "AI Agent" ? 1.08 : 0.94;
      utterance.onend = () => {
        if (activeLine < activeScript.lines.length - 1) {
          setActiveLine((prev) => prev + 1);
        } else {
          setIsPlaying(false);
          setActiveLine(0);
        }
      };
      window.speechSynthesis.speak(utterance);
      return () => {
        window.speechSynthesis.cancel();
      };
    }

    const timer = setTimeout(() => {
      if (activeLine < activeScript.lines.length - 1) {
        setActiveLine((prev) => prev + 1);
      } else {
        setIsPlaying(false);
        setActiveLine(0);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [isPlaying, activeLine, activeScript]);

  return (
    <main className="bg-page-backdrop min-h-screen overflow-hidden text-[#10183e]">
      {/* HERO SECTION */}
      <section className="relative mx-auto max-w-[1380px] px-5 pb-6 pt-8 sm:px-8 lg:px-10 lg:pb-8 lg:pt-24">
        <div className="grid items-center gap-8 lg:grid-cols-[1.03fr_0.97fr]">
          {/* Hero Content */}
          <div className="relative z-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-[#eae8ff]/95 px-4 py-1.5 text-[11.5px] font-extrabold uppercase tracking-[0.06em] text-[#5b3df5] shadow-sm">
              <AudioLines size={14} className="text-[#5b3df5]" />
              AI Voice Calling Agent
            </div>

            <h1 className="max-w-[660px] text-[38px] font-black leading-[1.08] tracking-[-1.6px] text-[#0c174a] sm:text-5xl lg:text-[54px]">
              Conversations That
              <br />
              Convert.{" "}
              <span className="relative inline-block">
                <span className="text-brand-gradient">Calls That Scale.</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 280 16"
                  fill="none"
                  className="pointer-events-none absolute -bottom-2 left-0 w-full"
                >
                  <path
                    d="M4 11C78 4 185 3 276 8"
                    stroke="url(#heroUnderlineGrad)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient
                      id="heroUnderlineGrad"
                      x1="0"
                      y1="0"
                      x2="280"
                      y2="0"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#5b3df5" />
                      <stop offset="100%" stopColor="#2563eb" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-[540px] text-[15px] leading-[1.65] text-slate-700 sm:text-base">
              Human-like AI voice agents that handle inbound and outbound calls,
              qualify leads, answer queries and book appointments — 24/7, at
              scale.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="bg-brand-gradient shadow-brand-btn flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5"
              >
                Book a Free Demo <ArrowRight size={17} />
              </Link>

              <button
                type="button"
                onClick={() => setVoiceModalOpen(true)}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-white/85 px-6 py-3 text-sm font-bold text-slate-900 shadow-sm transition hover:border-indigo-400 hover:bg-indigo-50"
              >
                <PlayCircle size={18} />
                Hear AI Agent
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[13px] font-semibold text-slate-800">
              <span className="flex items-center gap-2">
                <Languages size={17} className="text-[#4f46e5]" />
                Natural Hindi &amp; English
              </span>
              <span className="hidden h-4 w-px bg-indigo-200 sm:block" />
              <span className="flex items-center gap-2">
                <PhoneCall size={16} className="text-[#4f46e5]" />
                Inbound + Outbound
              </span>
              <span className="hidden h-4 w-px bg-indigo-200 sm:block" />
              <span className="flex items-center gap-2">
                <Clock size={16} className="text-[#4f46e5]" />
                24/7 Availability
              </span>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative mx-auto flex w-full max-w-[600px] items-center justify-center">
            {/* Soft blue ambient glow */}
  <div className="pointer-events-none absolute left-[10%] top-[15%] h-[280px] w-[280px] rounded-full bg-blue-400/30 blur-[100px]" />

  {/* Indigo center glow */}
  <div className="pointer-events-none absolute left-[30%] top-[20%] h-[300px] w-[300px] rounded-full bg-indigo-500/30 blur-[110px]" />

  {/* Purple side glow */}
  <div className="pointer-events-none absolute right-[5%] top-[35%] h-[260px] w-[260px] rounded-full bg-purple-400/30 blur-[100px]" />

  {/* Bottom blue-purple glow */}
  <div className="pointer-events-none absolute bottom-[2%] left-[20%] h-[150px] w-[65%] rounded-full bg-gradient-to-r from-blue-400/20 via-indigo-500/25 to-purple-400/20 blur-[65px]" />

            <div className="relative z-10 w-full">
              <Image
                src="/calling-agent/calling-agent-hero.png"
                alt="AI WorksForce voice calling agent"
                width={750}
                height={650}
                priority
                className="relative z-10 mx-auto h-auto max-h-[430px] w-full object-contain drop-shadow-[0_20px_30px_rgba(79,70,229,0.18)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BUILT FOR EVERY CONVERSATION */}
      <section className="relative z-20 mx-auto max-w-[1380px] px-5 pb-10 pt-2 sm:px-8 lg:px-10">
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-indigo-100 bg-white/85 px-6 py-4 shadow-[0_8px_25px_rgba(79,70,229,0.08)] backdrop-blur-xl lg:flex-row lg:rounded-full lg:px-8">
          <div className="shrink-0 text-center text-[13px] font-extrabold uppercase leading-tight tracking-[0.03em] text-[#111a49] lg:text-left">
            Built For Every
            <br className="hidden lg:block" /> Conversation
          </div>

          <div className="hidden h-8 w-px bg-indigo-200 lg:block" />

          <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-between lg:pl-4">
            {industriesStrip.map((industry) => {
              const Icon = industry.icon;
              return (
                <div
                  key={industry.name}
                  className="flex items-center gap-2 whitespace-nowrap text-[13.5px] font-bold text-slate-800"
                >
                  <Icon size={19} className="text-[#4f46e5]" strokeWidth={2} />
                  {industry.name}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ONE AI CALLING AGENT. EVERY CUSTOMER CONVERSATION. */}
      <section className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[780px] text-center">
          <h2 className="text-[28px] font-extrabold leading-tight tracking-tight text-[#10183e] sm:text-[34px]">
            One AI Calling Agent.{" "}
            <span className="text-brand-gradient">
              Every Customer Conversation.
            </span>
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate-700 sm:text-[15.5px]">
            Automate calls, engage leads, and move conversations to the next
            step — all with a human-like AI voice.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {conversationCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="flex items-start gap-4 rounded-[20px] border border-white bg-white/85 p-5 shadow-brand-card backdrop-blur-sm transition hover:-translate-y-1 sm:p-6"
              >
                <div
                  className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl ${card.tintBg} ${card.tintFg}`}
                >
                  <Icon size={25} strokeWidth={2} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[16px] font-extrabold text-[#0f172a]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-slate-600">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* KEY CAPABILITIES */}
      <section className="mx-auto max-w-[1380px] px-5 py-10 sm:px-8 lg:px-10">
        <div className="grid items-center gap-8 lg:grid-cols-[0.34fr_0.66fr]">
          <div>
            <span className="inline-flex rounded-full bg-[#eae8ff] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#5b3df5]">
              Key Capabilities
            </span>

            <h2 className="mt-3.5 text-[28px] font-extrabold leading-[1.15] tracking-tight text-[#10183e] sm:text-[34px]">
              A Smarter, Scalable Voice Agent for Your Business
            </h2>

            <p className="mt-3 text-[14.5px] leading-[1.6] text-slate-700">
              Everything you need to automate, manage and scale customer
              conversations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilityCards.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="rounded-[18px] border border-white bg-white/90 p-4 shadow-[0_8px_22px_-8px_rgba(79,70,229,0.1)] transition hover:-translate-y-0.5"
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${cap.tintBg} ${cap.tintFg}`}
                  >
                    <Icon size={20} strokeWidth={2.2} />
                  </div>
                  <h3 className="mt-3 text-[14px] font-extrabold text-[#0f172a]">
                    {cap.title}
                  </h3>
                  <p className="mt-1 text-[12px] leading-[1.45] text-slate-600">
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
     <HowItWorks/>

      {/* USE CASES BY INDUSTRY */}
      <section className="mx-auto max-w-[1380px] px-5 py-8 sm:px-8 lg:px-10">
        <div className="text-center">
          <span className="inline-flex rounded-full bg-[#eae8ff] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#5b3df5]">
            Use Cases By Industry
          </span>

          <h2 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight text-[#10183e] sm:text-[34px]">
            Real Business Impact Across Industries
          </h2>

          <p className="mt-2 text-[14.5px] text-slate-700 sm:text-[15.5px]">
            Deploy AI calling agents for your specific business needs and see
            measurable results.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
          {industryUseCases.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                href="/use-cases"
                key={item.title}
                className="group flex flex-col items-start rounded-[18px] border border-white bg-white/90 p-4 shadow-[0_8px_22px_-8px_rgba(79,70,229,0.1)] transition hover:-translate-y-1 hover:border-indigo-200"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl transition group-hover:scale-105 ${item.tintBg} ${item.tintFg}`}
                >
                  <Icon size={20} strokeWidth={2.1} />
                </div>
                <h3 className="mt-3 text-[15px] font-extrabold text-[#0f172a]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[12px] leading-[1.45] text-slate-600">
                  {item.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-[1380px] px-5 pb-8 pt-4 sm:px-8 lg:px-10">
        <div className="bg-cta-banner relative overflow-hidden rounded-[28px] px-6 py-8 text-white shadow-[0_15px_40px_rgba(79,70,229,0.25)] sm:px-10 lg:px-12">
          <div className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full border border-white/15" />
          <div className="pointer-events-none absolute -bottom-32 left-20 h-72 w-72 rounded-full border border-white/15" />
          <div className="pointer-events-none absolute -right-16 -top-28 h-80 w-80 rounded-full border border-white/15" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_50%,rgba(255,255,255,0.16),transparent_38%)]" />

          <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <h2 className="text-[28px] font-black leading-[1.12] tracking-tight sm:text-[34px]">
              Ready to Automate Your
              <br />
              Business Calls?
            </h2>

            <div className="hidden h-14 w-px bg-white/30 lg:block" />

            <p className="max-w-[360px] text-sm leading-relaxed text-white/95">
              Book a personalized demo and see how the AI Calling Agent can work
              for your business.
            </p>

            <Link
              href="/contact"
              className="flex items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-white px-6 py-3.5 text-sm font-extrabold text-[#0f172a] shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
            >
              <CalendarCheck2 size={18} className="text-[#4f46e5]" />
              Book a Free Demo
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* VOICE DEMO MODAL */}
      {voiceModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-xl rounded-[24px] border border-indigo-100 bg-white p-6 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eae8ff] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#5b3df5]">
                  <Volume2 size={13} />
                  Sample Voice Call
                </span>
                <h3 className="mt-2.5 text-xl font-extrabold text-[#0f172a]">
                  Hear the AI Calling Agent in Action
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setVoiceModalOpen(false)}
                aria-label="Close voice demo"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {sampleScripts.map((script) => (
                <button
                  key={script.industry}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveLine(0);
                    setSelectedIndustry(script.industry);
                  }}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    selectedIndustry === script.industry
                      ? "bg-brand-gradient text-white shadow-sm"
                      : "border border-indigo-100 bg-[#f4f7ff] text-slate-700 hover:bg-indigo-50"
                  }`}
                >
                  {script.industry}
                </button>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-indigo-100 bg-[#f8faff] p-4">
              <button
                type="button"
                onClick={() => {
                  if (isPlaying) {
                    setIsPlaying(false);
                    if (
                      typeof window !== "undefined" &&
                      "speechSynthesis" in window
                    ) {
                      window.speechSynthesis.cancel();
                    }
                  } else {
                    setActiveLine(0);
                    setIsPlaying(true);
                  }
                }}
                className="bg-brand-gradient shadow-brand-btn flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white"
                aria-label={isPlaying ? "Pause sample" : "Play sample"}
              >
                {isPlaying ? (
                  <Pause size={18} />
                ) : (
                  <Play size={18} className="ml-0.5" />
                )}
              </button>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>
                    {activeScript.industry} Agent · {activeScript.language}
                  </span>
                  <span className="tabular-nums text-slate-500">
                    {activeScript.duration}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              {activeScript.lines.map((line, index) => (
                <div
                  key={index}
                  className={`rounded-xl border px-3.5 py-2.5 text-[13px] leading-relaxed ${
                    isPlaying && activeLine === index
                      ? "border-indigo-300 bg-indigo-50/70 text-slate-900"
                      : "border-slate-100 bg-slate-50/70 text-slate-700"
                  }`}
                >
                  <span
                    className={`mr-2 text-xs font-extrabold ${
                      line.speaker === "AI Agent"
                        ? "text-indigo-700"
                        : "text-slate-900"
                    }`}
                  >
                    {line.speaker}:
                  </span>
                  {line.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}