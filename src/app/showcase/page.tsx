"use client";

import React, { useEffect, useRef, useState } from "react";

/* -------------------------------------------------------------------------- */
/*                                 Types & Data                               */
/* -------------------------------------------------------------------------- */

interface AgentDirectoryItem {
  id: string;
  title: string;
  description: string;
  tileBg: string;
  tileFg: string;
  icon: React.ReactNode;
}

interface FunnelStage {
  label: string;
  count: string;
  width: string;
  gradient: string;
  clipPath: string;
}

interface JourneyStep {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}

interface TranscriptMessage {
  sender: "AI" | "Lead";
  text: string;
}

const CALL_DURATION_SECONDS = 180; // 03:00
const INITIAL_CALL_SECONDS = 154; // 02:34
const CONNECTOR_WIDTH_PX = 40; // w-10 across 6 horizontal connectors = 240px

const NAV_DROPDOWNS: Record<string, { label: string; desc: string }[]> = {
  Solutions: [
    { label: "Lead Generation", desc: "Automate social discovery & enrichment" },
    { label: "Sales Automation", desc: "Score, script, call & follow up automatically" },
    { label: "Enterprise CRM", desc: "Centralized pipeline, analytics & notifications" },
  ],
  "AI Agents": [
    { label: "Mining & Qualification", desc: "Extract & classify Hot, Warm & Cold leads" },
    { label: "Voice & Script Agents", desc: "Personalized scripts and human-like AI calls" },
    { label: "Communication & Follow-up", desc: "WhatsApp templates, emails & reminders" },
  ],
};

const FUNNEL_STAGES: FunnelStage[] = [
  {
    label: "New Leads",
    count: "12,480",
    width: "100%",
    gradient: "linear-gradient(90deg, #1d4ed8 0%, #3b82f6 100%)",
    clipPath: "polygon(0% 0%, 100% 0%, 94% 100%, 6% 100%)",
  },
  {
    label: "Qualified",
    count: "6,480",
    width: "88%",
    gradient: "linear-gradient(90deg, #0284c7 0%, #38bdf8 100%)",
    clipPath: "polygon(0% 0%, 100% 0%, 93% 100%, 7% 100%)",
  },
  {
    label: "Contacted",
    count: "5,320",
    width: "76%",
    gradient: "linear-gradient(90deg, #0891b2 0%, #22d3ee 100%)",
    clipPath: "polygon(0% 0%, 100% 0%, 92% 100%, 8% 100%)",
  },
  {
    label: "Interested",
    count: "2,920",
    width: "64%",
    gradient: "linear-gradient(90deg, #16a34a 0%, #4ade80 100%)",
    clipPath: "polygon(0% 0%, 100% 0%, 91% 100%, 9% 100%)",
  },
  {
    label: "Converted",
    count: "1,840",
    width: "52%",
    gradient: "linear-gradient(90deg, #9a7418 0%, #c69a2c 100%)",
    clipPath: "polygon(0% 0%, 100% 0%, 91% 100%, 9% 100%)",
  },
];

const TRANSCRIPT_MESSAGES: TranscriptMessage[] = [
  {
    sender: "AI",
    text: "Hello Rahul ji, I'm calling from AI WorksForce...",
  },
  {
    sender: "Lead",
    text: "Yes, please tell me.",
  },
  {
    sender: "AI",
    text: "We help businesses automate lead generation and follow-ups...",
  },
];

/* -------------------------------------------------------------------------- */
/*                               Inline SVG Icons                             */
/* -------------------------------------------------------------------------- */

function BrandLogo() {
  return (
    <a href="#" className="flex items-center gap-2 select-none">
      <svg
        width="36"
        height="26"
        viewBox="0 0 46 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="awLogoBlue" x1="0" y1="0" x2="44" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="55%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
          <linearGradient id="awLogoCyan" x1="10" y1="28" x2="26" y2="6" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        <path
          d="M2.5 28L12.5 4H18L22.5 16.5L17.8 28L14.8 18.5L11.2 28H2.5Z"
          fill="url(#awLogoBlue)"
        />
        <path d="M9.5 20.5H16.5L14.8 24.5H8L9.5 20.5Z" fill="url(#awLogoCyan)" />
        <path
          d="M20.5 4H26L28.8 19L32.8 7H36.6L40.3 19L43 4H46L41.8 28H37.2L34.4 17.5L31.2 28H26.4L20.5 4Z"
          fill="url(#awLogoBlue)"
        />
      </svg>
      <span className="text-[19px] font-bold tracking-[-0.025em] text-[var(--text-primary)]">
        AI WorksForce
      </span>
    </a>
  );
}

function SparkleIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.5L13.9 8.1L19.5 10L13.9 11.9L12 17.5L10.1 11.9L4.5 10L10.1 8.1L12 2.5Z"
        fill="url(#sparkleGrad)"
      />
      <path
        d="M18.5 14.5L19.4 17.1L22 18L19.4 18.9L18.5 21.5L17.6 18.9L15 18L17.6 17.1L18.5 14.5Z"
        fill="#3b82f6"
      />
      <defs>
        <linearGradient id="sparkleGrad" x1="4" y1="2" x2="20" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function DatabaseIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
      <path d="M4.5 5.5v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V5.5" />
      <path d="M4.5 12v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V12" />
    </svg>
  );
}

function BarChartIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <rect x="4" y="13" width="4" height="7" rx="1" />
      <rect x="10" y="9" width="4" height="11" rx="1" />
      <rect x="16" y="4" width="4" height="16" rx="1" />
    </svg>
  );
}

function ScriptDocIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2.5H7a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7.5L14 2.5Z" />
      <path d="M14 2.5v5h5" />
      <line x1="8.5" y1="12" x2="15.5" y2="12" />
      <line x1="8.5" y1="15.5" x2="15.5" y2="15.5" />
      <line x1="8.5" y1="19" x2="12.5" y2="19" />
    </svg>
  );
}

function PhoneIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
    </svg>
  );
}

function CalendarIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <line x1="8" y1="3" x2="8" y2="6.5" />
      <line x1="16" y1="3" x2="16" y2="6.5" />
      <line x1="3.5" y1="10" x2="20.5" y2="10" />
    </svg>
  );
}

function MailIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.5 6.5L12 12.8l8.5-6.3" />
    </svg>
  );
}

function PaperPlaneIcon({ className = "w-4.5 h-4.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.8 2.2a1 1 0 0 0-1.03-.23L2.68 8.76a1 1 0 0 0 .06 1.89l7.15 2.49 2.49 7.15a1 1 0 0 0 .93.67h.03a1 1 0 0 0 .93-.71l6.79-18.09a1 1 0 0 0-.26-1.06ZM10.97 12.4l5.76-5.76-3.79 10.1-1.97-4.34Z" />
    </svg>
  );
}

function MonitorIcon({ className = "w-4.5 h-4.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2.5" y="4" width="19" height="12.5" rx="2" />
      <line x1="8" y1="20.5" x2="16" y2="20.5" />
      <line x1="12" y1="16.5" x2="12" y2="20.5" />
    </svg>
  );
}

function LayersIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 3 21 8 12 13 3 8 12 3" fill="currentColor" fillOpacity="0.22" />
      <polyline points="3 12.5 12 17.5 21 12.5" />
      <polyline points="3 16.5 12 21.5 21 16.5" />
    </svg>
  );
}

function CheckBadge({ size = "sm" }: { size?: "xs" | "sm" }) {
  const cls = size === "xs" ? "w-3.5 h-3.5" : "w-4 h-4";
  return (
    <span
      className={`${cls} inline-flex items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm shrink-0`}
    >
      <svg viewBox="0 0 16 16" className="w-2.5 h-2.5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="3.5 8.5 6.5 11.5 12.5 4.8" />
      </svg>
    </span>
  );
}

function FacebookIcon({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-label="Facebook">
      <circle cx="16" cy="16" r="16" fill="#1877F2" />
      <path
        d="M19.9 16.8l.6-3.9h-3.7v-2.5c0-1.1.5-2.1 2.2-2.1h1.7V5s-1.5-.3-3-.3c-3.1 0-5.1 1.9-5.1 5.2v3H9.3v3.9h3.3V26h4.2v-9.2h3.1Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function InstagramIcon({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-label="Instagram">
      <defs>
        <radialGradient id="igGrad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#FDF497" />
          <stop offset="5%" stopColor="#FDF497" />
          <stop offset="45%" stopColor="#FD5949" />
          <stop offset="60%" stopColor="#D6249F" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <circle cx="16" cy="16" r="16" fill="url(#igGrad)" />
      <rect x="8.5" y="8.5" width="15" height="15" rx="4.2" stroke="#FFFFFF" strokeWidth="1.9" />
      <circle cx="16" cy="16" r="3.4" stroke="#FFFFFF" strokeWidth="1.9" />
      <circle cx="20.2" cy="11.8" r="1.1" fill="#FFFFFF" />
    </svg>
  );
}

function LinkedInIcon({ size = 28, rounded = "circle" }: { size?: number; rounded?: "circle" | "square" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-label="LinkedIn">
      {rounded === "circle" ? (
        <circle cx="16" cy="16" r="16" fill="#0A66C2" />
      ) : (
        <rect width="32" height="32" rx="7" fill="#0A66C2" />
      )}
      <path
        d="M11.6 13.1H8.4V23h3.2v-9.9ZM10 8.2a1.88 1.88 0 1 0 0 3.76 1.88 1.88 0 0 0 0-3.76ZM23.6 17.3c0-3.04-1.62-4.46-3.79-4.46a3.27 3.27 0 0 0-2.96 1.63v-1.37h-3.19V23h3.19v-5.3c0-1.4.27-2.75 2-2.75 1.7 0 1.73 1.6 1.73 2.84V23h3.02v-5.7Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function RedditIcon({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-label="Reddit">
      <circle cx="16" cy="16" r="16" fill="#FF4500" />
      <circle cx="16" cy="17.2" r="6.2" fill="#FFFFFF" />
      <circle cx="10.2" cy="14.9" r="1.8" fill="#FFFFFF" />
      <circle cx="21.8" cy="14.9" r="1.8" fill="#FFFFFF" />
      <circle cx="13.7" cy="16.8" r="1.05" fill="#FF4500" />
      <circle cx="18.3" cy="16.8" r="1.05" fill="#FF4500" />
      <path d="M13.3 20c.8.7 1.7 1 2.7 1s1.9-.3 2.7-1" stroke="#FF4500" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M16 11l1.2-3.5 3.1.7" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="21.2" cy="8.4" r="1.3" fill="#FFFFFF" />
    </svg>
  );
}

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-label="WhatsApp">
      <circle cx="14" cy="14" r="13.5" fill="#22C55E" />
      <path
        d="M14 7a6.9 6.9 0 0 0-5.97 10.35L7 21.2l3.95-1.03A6.9 6.9 0 1 0 14 7Z"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M11.65 11.2c-.2-.44-.4-.45-.6-.46h-.5c-.18 0-.46.07-.7.33-.25.27-.93.9-.93 2.2s.95 2.54 1.08 2.72c.13.17 1.84 2.94 4.54 4 2.25.88 2.7.7 3.19.66.48-.04 1.56-.64 1.78-1.26.22-.61.22-1.14.15-1.25-.06-.11-.24-.17-.5-.3-.27-.14-1.56-.77-1.8-.86-.24-.09-.42-.13-.6.13-.17.27-.68.86-.83 1.03-.15.18-.3.2-.57.07-.26-.13-1.11-.41-2.12-1.31-.78-.7-1.31-1.56-1.46-1.83-.16-.26-.02-.4.11-.53.12-.12.27-.31.4-.46.13-.16.17-.27.26-.44.09-.18.04-.33-.02-.46-.07-.14-.59-1.45-.82-1.97Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function GmailIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 22" fill="none" aria-label="Email">
      <rect x="1" y="1" width="26" height="20" rx="3" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
      <path d="M2 4v14a2 2 0 0 0 2 2h3V9.5L14 14.5l7-5V20h3a2 2 0 0 0 2-2V4a2 2 0 0 0-3.2-1.6L14 9 5.2 2.4A2 2 0 0 0 2 4Z" fill="#EA4335" />
      <path d="M2 4v14a2 2 0 0 0 2 2h3V9.5L2 5.7V4Z" fill="#4285F4" />
      <path d="M26 4v14a2 2 0 0 1-2 2h-3V9.5l5-3.8V4Z" fill="#34A853" />
    </svg>
  );
}

function AIAgentHeadsetAvatar() {
  return (
    <div className="relative flex h-[62px] w-[62px] items-center justify-center rounded-full bg-gradient-to-br from-[#dbeafe] via-[#eff6ff] to-[#e0e7ff] ring-4 ring-indigo-100/80 shadow-md">
      <svg viewBox="0 0 64 64" className="h-[52px] w-[52px]" fill="none" aria-hidden="true">
        <path d="M14 57c1.5-10 8.5-15 18-15s16.5 5 18 15" fill="#2563eb" />
        <path d="M26 43.5L32 51l6-7.5" fill="#ffffff" fillOpacity="0.92" />
        <circle cx="32" cy="27" r="11.5" fill="#f8fafc" stroke="#3b82f6" strokeWidth="1.5" />
        <path d="M20.5 26.5c0-7 5.2-12 11.5-12s11.5 5 11.5 12c-3-3.2-6.7-4.8-11.5-4.8s-8.5 1.6-11.5 4.8Z" fill="#1d4ed8" />
        <circle cx="28" cy="27.5" r="1.4" fill="#1e3a8a" />
        <circle cx="36" cy="27.5" r="1.4" fill="#1e3a8a" />
        <path d="M28.5 32.5c1 .9 2.2 1.3 3.5 1.3s2.5-.4 3.5-1.3" stroke="#1e3a8a" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M18.5 26.5C18.5 18 24.5 12 32 12s13.5 6 13.5 14.5" stroke="#1d4ed8" strokeWidth="2.8" strokeLinecap="round" />
        <rect x="16" y="24" width="4.8" height="9" rx="2.4" fill="#3b82f6" />
        <rect x="43.2" y="24" width="4.8" height="9" rx="2.4" fill="#3b82f6" />
        <path d="M45.5 32.5c-.5 4.2-3.5 6.3-9 6.5" stroke="#1e40af" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="35.5" cy="39" r="1.9" fill="#2563eb" />
      </svg>
    </div>
  );
}

function RahulAvatar() {
  return (
    <div className="h-[46px] w-[46px] shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-[#e0e7ff] to-[#dbeafe] ring-2 ring-indigo-100">
      <svg viewBox="0 0 64 64" className="h-full w-full" fill="none" aria-hidden="true">
        <path d="M11 64c2-13.5 10.5-20 21-20s19 6.5 21 20H11Z" fill="#2563eb" />
        <path d="M25.5 44.5L32 52.5l6.5-8" fill="#1e3a8a" fillOpacity="0.22" />
        <path d="M27.5 42h9v5.5L32 50l-4.5-2.5V42Z" fill="#f1c29b" />
        <ellipse cx="32" cy="28" rx="11.5" ry="13.5" fill="#f4c7a1" />
        <circle cx="20.5" cy="29" r="2.6" fill="#eab68d" />
        <circle cx="43.5" cy="29" r="2.6" fill="#eab68d" />
        <path
          d="M20.2 26c-.6-7.6 4.4-13.8 11.8-14 6.6-.2 12.2 4.6 12 13.5-1.4-4-4.2-6.8-8.2-7.5-4.8-.9-11.2.9-15.6 8Z"
          fill="#2d1f18"
        />
        <path d="M25 25c1-.7 2.4-.9 3.6-.5" stroke="#2d1f18" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M35.4 24.5c1.2-.4 2.6-.2 3.6.5" stroke="#2d1f18" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="27.2" cy="27.8" r="1.4" fill="#1f2937" />
        <circle cx="36.8" cy="27.8" r="1.4" fill="#1f2937" />
        <path d="M32 28.5v3.8c0 .5-.4.9-.9.9" stroke="#d49a6f" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M27.8 35.6c2.4 2.2 6 2.2 8.4 0" stroke="#9a3412" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M22.5 34.5c1.8 4.8 5.2 7 9.5 7s7.7-2.2 9.5-7c-.5 2.5-3.2 5.2-9.5 5.2s-9-2.7-9.5-5.2Z" fill="#2d1f18" fillOpacity="0.14" />
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                     Animated Flow Connectors & Data Packets                */
/* -------------------------------------------------------------------------- */

function FlowArrowBadge({
  delayIndex = 0,
  active = false,
  accentColor = "#22d3ee",
}: {
  delayIndex?: number;
  active?: boolean;
  accentColor?: string;
}) {
  return (
    <div
      style={{ width: `${CONNECTOR_WIDTH_PX}px` }}
      className="relative flex shrink-0 items-center justify-center"
    >
      <div className="relative flex h-8 w-full items-center justify-center overflow-visible">
        {/* Base rail + marching dashed data stream */}
      <svg
  className="pointer-events-none absolute inset-x-0 top-1/2 h-3 w-full -translate-y-1/2 overflow-visible"
  viewBox={`0 0 ${CONNECTOR_WIDTH_PX} 12`}
  fill="none"
  aria-hidden="true"
>
          {/* Soft glow track */}
          <line
            x1="0"
            y1="6"
            x2={CONNECTOR_WIDTH_PX}
            y2="6"
            stroke={active ? "rgba(79, 70, 229, 0.35)" : "rgba(129, 140, 248, 0.24)"}
            strokeWidth={active ? "5" : "4"}
            strokeLinecap="round"
            style={{ transition: "stroke 350ms ease, stroke-width 350ms ease" }}
          />
          {/* Solid thin rail */}
          <line
            x1="0"
            y1="6"
            x2={CONNECTOR_WIDTH_PX}
            y2="6"
            stroke="#a5b4fc"
            strokeWidth="1.6"
          />
          {/* Animated flowing dashes */}
          <line
            x1="0"
            y1="6"
            x2={CONNECTOR_WIDTH_PX}
            y2="6"
            stroke={active ? "#4f46e5" : "#6366f1"}
            strokeWidth="2.2"
            strokeDasharray="4 6"
            strokeLinecap="round"
            className="aw-wf-dash-line"
            style={{ animationDuration: active ? "0.65s" : "1.15s" }}
          />
        </svg>

        {/* Glowing Data Packet #1 (continuous wave) */}
        <span
          aria-hidden="true"
          className="aw-wf-packet pointer-events-none absolute top-1/2 h-[6px] w-[10px] -translate-y-1/2 rounded-full"
          style={{
            background: `linear-gradient(90deg, rgba(255,255,255,0) 0%, ${accentColor} 55%, #ffffff 100%)`,
            boxShadow: `0 0 8px 1px ${accentColor}`,
            animationDelay: `${delayIndex * 0.26}s`,
            animationDuration: active ? "1.05s" : "1.55s",
          }}
        />

        {/* Glowing Data Packet #2 (staggered echo) */}
        <span
          aria-hidden="true"
          className="aw-wf-packet pointer-events-none absolute top-1/2 h-[4.5px] w-[7px] -translate-y-1/2 rounded-full"
          style={{
            background: "linear-gradient(90deg, rgba(99,102,241,0) 0%, #6366f1 65%, #dbeafe 100%)",
            boxShadow: "0 0 6px rgba(99, 102, 241, 0.85)",
            animationDelay: `${delayIndex * 0.26 + 0.78}s`,
            animationDuration: active ? "1.05s" : "1.55s",
          }}
        />

        {/* Center arrow badge */}
        <span
          className={`relative z-10 flex h-[20px] w-[20px] items-center justify-center rounded-full bg-gradient-to-br from-[#6366f1] to-[#2563eb] text-white ring-2 ring-white transition-transform duration-300 ${
            active
              ? "scale-115 shadow-[0_0_16px_rgba(79,70,229,0.65)]"
              : "shadow-[0_3px_10px_rgba(79,70,229,0.4)]"
          }`}
        >
          <svg
            viewBox="0 0 16 16"
            className="aw-wf-arrow-nudge h-2.5 w-2.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ animationDelay: `${delayIndex * 0.22}s` }}
          >
            <path d="M3.5 8h8.5M8.5 4.5L12 8l-3.5 3.5" />
          </svg>
        </span>
      </div>
    </div>
  );
}

function LoopChevronBadge({ direction = "right" }: { direction?: "left" | "right" }) {
  return (
    <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-gradient-to-br from-[#6366f1] to-[#2563eb] text-white shadow-[0_4px_14px_rgba(79,70,229,0.48)] ring-2 ring-white">
      <svg
        viewBox="0 0 16 16"
        className={`h-3.5 w-3.5 ${direction === "left" ? "rotate-180" : ""}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4.5 4.5L8 8l-3.5 3.5M9 4.5L12.5 8 9 11.5" />
      </svg>
    </span>
  );
}

function WorkflowLoopConnector({ isSyncing }: { isSyncing: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number>(1280);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const next = Math.round(el.getBoundingClientRect().width);
      if (next > 0) setWidth(next);
    };

    updateWidth();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const totalGaps = CONNECTOR_WIDTH_PX * 6;
  const leftStartX = (width - totalGaps) / 14;
  const rightStartX = width - leftStartX;
  const midX = width / 2;
  const midY = 56;
  const radius = 28;
  const svgHeight = 104;

  // Both paths flow inward into the central CRM System card
  const leftPath = `M ${leftStartX} 0 L ${leftStartX} ${midY - radius} Q ${leftStartX} ${midY} ${
    leftStartX + radius
  } ${midY} L ${midX} ${midY}`;

  const rightPath = `M ${rightStartX} 0 L ${rightStartX} ${midY - radius} Q ${rightStartX} ${midY} ${
    rightStartX - radius
  } ${midY} L ${midX} ${midY}`;

  const leftBadgeX = Math.max(leftStartX + radius + 24, width * 0.24);
  const rightBadgeX = Math.min(rightStartX - radius - 24, width * 0.76);

  return (
    <div
      ref={containerRef}
      className="relative mt-0 flex h-[104px] items-end justify-center pb-1"
    >
      {/* Dynamic Pixel-Accurate Curved SVG Data Conduits */}
      <svg
        width={width}
        height={svgHeight}
        viewBox={`0 0 ${width} ${svgHeight}`}
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 overflow-visible"
      >
        <defs>
          <linearGradient id="awWfCurveGlowLeft" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="55%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
          <linearGradient id="awWfCurveGlowRight" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
          <filter id="awWfPacketGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Left Conduit: Lead Sources -> CRM System */}
        <path
          d={leftPath}
          stroke="rgba(99, 102, 241, 0.16)"
          strokeWidth={isSyncing ? 7.5 : 6}
          strokeLinecap="round"
        />
        <path
          d={leftPath}
          stroke="#a5b4fc"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d={leftPath}
          stroke="url(#awWfCurveGlowLeft)"
          strokeWidth="2.6"
          strokeDasharray="8 10"
          strokeLinecap="round"
          className="aw-wf-curve-dash"
        />

        {/* Right Conduit: Communication Agent -> CRM System */}
        <path
          d={rightPath}
          stroke="rgba(139, 92, 246, 0.16)"
          strokeWidth={isSyncing ? 7.5 : 6}
          strokeLinecap="round"
        />
        <path
          d={rightPath}
          stroke="#b4a7f8"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d={rightPath}
          stroke="url(#awWfCurveGlowRight)"
          strokeWidth="2.6"
          strokeDasharray="8 10"
          strokeLinecap="round"
          className="aw-wf-curve-dash"
        />

        {/* Animated Data Packets: Left Curve (Lead Sources -> CRM) */}
        {[0, 1.15, 2.3].map((delay, idx) => (
          <g key={`lp-${idx}`} filter="url(#awWfPacketGlow)">
            <circle r={isSyncing ? "5.2" : "4.2"} fill={idx % 2 === 0 ? "#22d3ee" : "#3b82f6"} opacity="0.95">
              <animateMotion
                dur="3.4s"
                begin={`${delay}s`}
                repeatCount="indefinite"
                path={leftPath}
              />
            </circle>
            <circle r="2.1" fill="#ffffff">
              <animateMotion
                dur="3.4s"
                begin={`${delay}s`}
                repeatCount="indefinite"
                path={leftPath}
              />
            </circle>
          </g>
        ))}

        {/* Animated Data Packets: Right Curve (Communication Agent -> CRM) */}
        {[0.4, 1.55, 2.7].map((delay, idx) => (
          <g key={`rp-${idx}`} filter="url(#awWfPacketGlow)">
            <circle r={isSyncing ? "5.2" : "4.2"} fill={idx % 2 === 0 ? "#f43f5e" : "#8b5cf6"} opacity="0.95">
              <animateMotion
                dur="3.4s"
                begin={`${delay}s`}
                repeatCount="indefinite"
                path={rightPath}
              />
            </circle>
            <circle r="2.1" fill="#ffffff">
              <animateMotion
                dur="3.4s"
                begin={`${delay}s`}
                repeatCount="indefinite"
                path={rightPath}
              />
            </circle>
          </g>
        ))}
      </svg>

      {/* Left >> Direction Badge (Lead Sources -> CRM) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[56px] z-10 -translate-x-1/2 -translate-y-1/2"
        style={{ left: `${leftBadgeX}px` }}
      >
        <LoopChevronBadge direction="right" />
      </div>

      {/* Right << Direction Badge (Communication Agent -> CRM) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[56px] z-10 -translate-x-1/2 -translate-y-1/2"
        style={{ left: `${rightBadgeX}px` }}
      >
        <LoopChevronBadge direction="left" />
      </div>

      {/* Centered CRM System Card */}
      <div
        className={`relative z-20 flex items-center gap-3.5 rounded-[22px] border-[2px] border-[#7579f7] bg-gradient-to-r from-[#eff2ff] via-[#e6ebff] to-[#eef2ff] px-7 py-3 transition-all duration-500 ${
          isSyncing
            ? "scale-[1.03] shadow-[0_18px_42px_-8px_rgba(79,70,229,0.46)] ring-4 ring-indigo-200/80"
            : "shadow-[0_14px_32px_-8px_rgba(79,70,229,0.3)] ring-4 ring-indigo-100/60"
        }`}
      >
        {/* Expanding pulse ring when CRM receives synced data */}
        <span
          aria-hidden="true"
          className="aw-wf-crm-ripple pointer-events-none absolute inset-[-2px] rounded-[22px] border border-indigo-400/70"
        />

        {/* Left incoming arrowhead */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9px] top-1/2 -translate-y-1/2 border-y-[5px] border-l-[7px] border-y-transparent border-l-[#6366f1]"
        />
        {/* Right incoming arrowhead */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-[9px] top-1/2 -translate-y-1/2 border-y-[5px] border-r-[7px] border-y-transparent border-r-[#6366f1]"
        />

        <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#4f46e5] to-[#2563eb] text-white shadow-md">
          <span
            aria-hidden="true"
            className="aw-wf-badge-ripple pointer-events-none absolute inset-0 rounded-full border border-indigo-400/70"
          />
          <LayersIcon className="h-5 w-5" />
        </span>
        <div>
          <h3 className="text-[17px] font-bold leading-tight text-[var(--text-primary)]">
            CRM System
          </h3>
          <p className="mt-0.5 text-[11px] leading-[1.35] text-[var(--text-primary)]/85">
            Centralized lead management, follow-ups,
            <br />
            notifications &amp; full activity history
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 Area Chart                                 */
/* -------------------------------------------------------------------------- */

function CallsOverviewChart() {
  const xLabels = ["Dec 16", "Dec 17", "Dec 18", "Dec 19", "Dec 20", "Dec 21"];
  const yLabels = [600, 400, 200, 0];

  const dataPoints = [
    { x: 14, y: 69, major: true },
    { x: 38, y: 58, major: false },
    { x: 64, y: 55, major: true },
    { x: 92, y: 46, major: false },
    { x: 114, y: 48, major: true },
    { x: 138, y: 36, major: false },
    { x: 164, y: 26, major: true },
    { x: 192, y: 20, major: false },
    { x: 214, y: 17, major: true },
    { x: 238, y: 35, major: false },
    { x: 264, y: 27, major: true },
  ];

  const linePath = dataPoints
    .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x} ${pt.y}`)
    .join(" ");

  const areaPath = `${linePath} L ${dataPoints[dataPoints.length - 1].x} 96 L ${dataPoints[0].x} 96 Z`;

  return (
    <div className="mt-1.5 flex h-[118px] w-full flex-col justify-between">
      <div className="relative flex flex-1 items-stretch">
        <div className="flex w-6 flex-col justify-between pb-1 pr-1 text-right text-[9.5px] font-medium text-[var(--text-muted)] tabular-nums">
          {yLabels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>

        <div className="relative flex-1">
          <svg viewBox="0 0 280 98" className="h-full w-full overflow-visible" preserveAspectRatio="none">
            <defs>
              <linearGradient id="callsAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {[2, 33, 64, 96].map((yPos) => (
              <line
                key={yPos}
                x1="0"
                y1={yPos}
                x2="280"
                y2={yPos}
                stroke="#e2e8f0"
                strokeWidth="1"
              />
            ))}

            <path d={areaPath} fill="url(#callsAreaGrad)" />

            <path
              d={linePath}
              fill="none"
              stroke="#2563eb"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {dataPoints.map((pt, i) => (
            <span
              key={i}
              style={{
                left: `${(pt.x / 280) * 100}%`,
                top: `${(pt.y / 98) * 100}%`,
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2563eb] ring-[1.5px] ring-white ${
                pt.major ? "h-[6.5px] w-[6.5px]" : "h-[4.5px] w-[4.5px] opacity-90"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="flex justify-between pl-6 pt-1 text-[9px] font-medium text-[var(--text-muted)]">
        {xLabels.map((date) => (
          <span key={date}>{date}</span>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Main Component                              */
/* -------------------------------------------------------------------------- */

export default function ShowcasePage() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [callSeconds, setCallSeconds] = useState<number>(INITIAL_CALL_SECONDS);
  const [isCallPaused, setIsCallPaused] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isCallEnded, setIsCallEnded] = useState<boolean>(false);

  // Active stage flowing sequentially across the hero workflow: 0..6 = nodes, 7 = CRM sync
  const [activeStep, setActiveStep] = useState<number>(0);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  useEffect(() => {
    if (hoveredStep !== null) return;
    const stepTimer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 8);
    }, 1500);
    return () => window.clearInterval(stepTimer);
  }, [hoveredStep]);

  useEffect(() => {
    if (isCallPaused || isCallEnded) return;
    const timer = window.setInterval(() => {
      setCallSeconds((prev) => (prev >= CALL_DURATION_SECONDS ? INITIAL_CALL_SECONDS : prev + 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isCallPaused, isCallEnded]);

  const highlightedStep = hoveredStep ?? activeStep;

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const agentCards: AgentDirectoryItem[] = [
    {
      id: "mining",
      title: "Mining Agent",
      description: "Finds & extracts leads from social platforms",
      tileBg: "var(--tint-blue-bg)",
      tileFg: "var(--tint-blue-fg)",
      icon: <DatabaseIcon className="h-[19px] w-[19px]" />,
    },
    {
      id: "qualification",
      title: "Lead Qualification",
      description: "Scores leads as Hot, Warm or Cold",
      tileBg: "var(--tint-purple-bg)",
      tileFg: "var(--tint-purple-fg)",
      icon: <BarChartIcon className="h-[19px] w-[19px]" />,
    },
    {
      id: "script",
      title: "Script Agent",
      description: "Generates calling scripts for AI & human callers",
      tileBg: "var(--tint-indigo-bg)",
      tileFg: "#2563eb",
      icon: <ScriptDocIcon className="h-[19px] w-[19px]" />,
    },
    {
      id: "calling",
      title: "AI Calling Agent",
      description: "Makes automated voice calls and handles conversations",
      tileBg: "#dbeafe",
      tileFg: "#2563eb",
      icon: <PhoneIcon className="h-[18px] w-[18px]" />,
    },
    {
      id: "followup",
      title: "Follow-up Agent",
      description: "Creates follow-ups and next actions",
      tileBg: "var(--tint-purple-bg)",
      tileFg: "#7c3aed",
      icon: <CalendarIcon className="h-[19px] w-[19px]" />,
    },
    {
      id: "communication",
      title: "Communication Agent",
      description: "Sends WhatsApp messages & emails",
      tileBg: "#f3e8ff",
      tileFg: "#7e22ce",
      icon: <PaperPlaneIcon className="h-[18px] w-[18px]" />,
    },
    {
      id: "crm",
      title: "CRM Management",
      description: "Centralized lead, call, follow-up and notification system",
      tileBg: "var(--tint-blue-bg)",
      tileFg: "#2563eb",
      icon: <MonitorIcon className="h-[19px] w-[19px]" />,
    },
  ];

  const journeySteps: JourneyStep[] = [
    {
      id: "discovered",
      title: "Lead Discovered",
      subtitle: "(Mining Agent)",
      icon: <LinkedInIcon size={28} rounded="square" />,
    },
    {
      id: "qualified",
      title: "Qualified as Hot",
      subtitle: "(Qualification Agent)",
      icon: (
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#ede9fe] text-[#6d28d9]">
          <BarChartIcon className="h-4 w-4" />
        </span>
      ),
    },
    {
      id: "script",
      title: "Script Generated",
      subtitle: "(Script Agent)",
      icon: (
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#dbeafe] text-[#2563eb]">
          <ScriptDocIcon className="h-4 w-4" />
        </span>
      ),
    },
    {
      id: "call",
      title: "AI Call Completed",
      subtitle: "(Calling Agent)",
      icon: (
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#dbeafe] text-[#2563eb]">
          <PhoneIcon className="h-3.5 w-3.5" />
        </span>
      ),
    },
    {
      id: "followup",
      title: "Follow-up Scheduled",
      subtitle: "(Follow-up Agent)",
      icon: (
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#ede9fe] text-[#6d28d9]">
          <CalendarIcon className="h-4 w-4" />
        </span>
      ),
    },
    {
      id: "comm",
      title: "WhatsApp & Email Sent",
      subtitle: "(Communication Agent)",
      icon: (
        <span className="flex items-center gap-1">
          <WhatsAppIcon size={22} />
          <span className="flex h-[22px] w-[22px] items-center justify-center rounded-md bg-rose-50 text-rose-500 ring-1 ring-rose-200">
            <MailIcon className="h-3.5 w-3.5" />
          </span>
        </span>
      ),
    },
    {
      id: "crm",
      title: "CRM Updated",
      subtitle: "(With Notification)",
      icon: (
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#e0e7ff] text-[#4f46e5]">
          <LayersIcon className="h-4 w-4" />
        </span>
      ),
    },
  ];

  const waveHeightsLeft = [10, 18, 28, 16, 26, 20, 12];
  const waveHeightsRight = [12, 22, 30, 18, 28, 16, 10];

  const nodeActiveClass = (idx: number, ringClass: string, shadowClass: string) =>
    highlightedStep === idx
      ? `-translate-y-1.5 ring-2 ${ringClass} ${shadowClass}`
      : "translate-y-0";

  return (
    <div className="bg-page-backdrop min-h-screen w-full text-[var(--text-primary)]">
      {/* Scoped Hero & Data-Flow Keyframes */}
      <style>{`
        @keyframes aw-wf-fade-up {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .aw-wf-enter {
          animation: aw-wf-fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes aw-wf-dash-flow {
          from { stroke-dashoffset: 20; }
          to { stroke-dashoffset: 0; }
        }
        .aw-wf-dash-line {
          animation: aw-wf-dash-flow 1.1s linear infinite;
        }

        @keyframes aw-wf-curve-flow {
          from { stroke-dashoffset: 36; }
          to { stroke-dashoffset: 0; }
        }
        .aw-wf-curve-dash {
          animation: aw-wf-curve-flow 1.45s linear infinite;
        }

        @keyframes aw-wf-packet-travel {
          0%   { left: -6px; opacity: 0; transform: translateY(-50%) scale(0.75); }
          15%  { opacity: 1; transform: translateY(-50%) scale(1); }
          85%  { opacity: 1; transform: translateY(-50%) scale(1); }
          100% { left: calc(100% - 4px); opacity: 0; transform: translateY(-50%) scale(0.75); }
        }
        .aw-wf-packet {
          animation: aw-wf-packet-travel 1.55s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        @keyframes aw-wf-arrow-nudge {
          0%, 100% { transform: translateX(-0.5px); }
          50% { transform: translateX(1.5px); }
        }
        .aw-wf-arrow-nudge {
          animation: aw-wf-arrow-nudge 1.2s ease-in-out infinite;
        }

        @keyframes aw-wf-badge-ripple {
          0% { transform: scale(1); opacity: 0.72; }
          100% { transform: scale(1.62); opacity: 0; }
        }
        .aw-wf-badge-ripple {
          animation: aw-wf-badge-ripple 1.8s ease-out infinite;
        }

        @keyframes aw-wf-crm-ripple {
          0% { transform: scale(1); opacity: 0.55; }
          100% { transform: scale(1.06, 1.24); opacity: 0; }
        }
        .aw-wf-crm-ripple {
          animation: aw-wf-crm-ripple 2.4s ease-out infinite;
        }

        @keyframes aw-wf-shimmer {
          0% { transform: translateX(-140%) skewX(-18deg); }
          100% { transform: translateX(260%) skewX(-18deg); }
        }
        .aw-wf-shimmer::after {
          content: "";
          position: absolute;
          inset: 0;
          width: 45%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent);
          animation: aw-wf-shimmer 3.8s ease-in-out infinite;
          pointer-events: none;
        }

        @keyframes aw-wf-sparkle-twinkle {
          0%, 100% { transform: scale(1) rotate(0deg); }
          50% { transform: scale(1.18) rotate(12deg); }
        }
        .aw-wf-sparkle {
          animation: aw-wf-sparkle-twinkle 2.6s ease-in-out infinite;
        }

        @keyframes aw-wf-orb-drift {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(18px, -10px) scale(1.06); }
        }
        .aw-wf-orb-drift {
          animation: aw-wf-orb-drift 9s ease-in-out infinite;
        }

        @keyframes aw-wf-status-ping {
          0% { transform: scale(1); opacity: 0.75; }
          75%, 100% { transform: scale(2.2); opacity: 0; }
        }
        .aw-wf-status-ping {
          animation: aw-wf-status-ping 1.7s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .aw-wf-enter,
          .aw-wf-dash-line,
          .aw-wf-curve-dash,
          .aw-wf-packet,
          .aw-wf-arrow-nudge,
          .aw-wf-badge-ripple,
          .aw-wf-crm-ripple,
          .aw-wf-shimmer::after,
          .aw-wf-sparkle,
          .aw-wf-orb-drift,
          .aw-wf-status-ping {
            animation: none !important;
          }
        }
      `}</style>

     

      {/* ------------------------------------------------------------------ */}
      {/*                              Main Canvas                           */}
      {/* ------------------------------------------------------------------ */}
      <main id="showcase" className="mx-auto max-w-[1440px] px-4 pb-8 pt-3.5 sm:px-8">
        {/* Animated Hero Heading & Status Legend */}
        <section className="relative flex flex-col justify-between pt-18 gap-3 md:flex-row md:items-end">
          {/* Soft ambient drifting background glow */}
          <div
            aria-hidden="true"
            className="aw-wf-orb-drift pointer-events-none absolute -top-6 left-10 -z-10 h-36 w-72 rounded-full bg-indigo-400/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="aw-wf-orb-drift pointer-events-none absolute -top-2 right-24 -z-10 h-32 w-64 rounded-full bg-sky-400/15 blur-3xl"
            style={{ animationDelay: "-4s" }}
          />

          <div>
            <div
              className="aw-wf-enter aw-wf-shimmer relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-[var(--border-lavender)] bg-[var(--bg-lavender-pill)]/90 px-3 py-1 text-[12px] font-semibold text-[#1e293b] shadow-xs"
              style={{ animationDelay: "40ms" }}
            >
              <span className="aw-wf-sparkle inline-flex">
                <SparkleIcon className="h-3.5 w-3.5" />
              </span>
              <span>AI CRM Showcase</span>
            </div>

            <h1
              className="aw-wf-enter mt-1.5 text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-[var(--text-primary)] sm:text-[28px]"
              style={{ animationDelay: "120ms" }}
            >
              Complete AI CRM Workflow – From Lead Discovery to Conversion
            </h1>
            <p
              className="aw-wf-enter mt-1 text-[13px] font-normal text-[var(--text-secondary)]"
              style={{ animationDelay: "200ms" }}
            >
              See how our AI agents work together to find leads, qualify them, make calls, automate
              follow-ups, and manage everything in one CRM.
            </p>
          </div>

          {/* Animated Status Legend Card */}
          <div
            className="aw-wf-enter inline-flex w-fit shrink-0 items-center gap-4 rounded-xl border border-slate-200/90 bg-white/95 px-4 py-2 text-[12px] font-medium text-[var(--text-primary)] shadow-[0_6px_18px_-6px_rgba(15,23,42,0.08)]"
            style={{ animationDelay: "260ms" }}
          >
            <span className="inline-flex items-center gap-1.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="aw-wf-status-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              Completed
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="relative flex h-2.5 w-2.5">
                <span
                  className="aw-wf-status-ping absolute inline-flex h-full w-full rounded-full bg-[#3b82f6]"
                  style={{ animationDelay: "0.5s" }}
                />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2563eb]" />
              </span>
              In Progress
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="relative flex h-2.5 w-2.5">
                <span
                  className="aw-wf-status-ping absolute inline-flex h-full w-full rounded-full bg-[#a78bfa]"
                  style={{ animationDelay: "1s" }}
                />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#8b5cf6]" />
              </span>
              Next Step
            </span>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*              Animated Workflow Architecture Diagram              */}
        {/* ---------------------------------------------------------------- */}
        <section className="relative mt-3 overflow-x-auto pb-2 pt-7">
          <div className="min-w-[1160px] px-1">
            {/* Top 7 Nodes Row */}
            <div className="relative z-10 flex items-stretch">
              {/* 1. Lead Sources */}
              <div
                onMouseEnter={() => setHoveredStep(0)}
                onMouseLeave={() => setHoveredStep(null)}
                style={{ animationDelay: "280ms" }}
                className={`aw-wf-enter flex min-w-0 flex-1 cursor-pointer flex-col items-center justify-center rounded-2xl border border-[#d8ddff] bg-gradient-to-b from-white to-[#f6f8ff] px-2.5 py-3.5 text-center shadow-[0_10px_28px_-12px_rgba(79,70,229,0.18)] transition-all duration-500 ${nodeActiveClass(
                  0,
                  "ring-indigo-400/75",
                  "shadow-[0_16px_34px_-8px_rgba(79,70,229,0.34)]"
                )}`}
              >
                <h2 className="text-[13.5px] font-bold text-[var(--text-primary)]">Lead Sources</h2>
                <div className="mt-3 flex items-center justify-center gap-1.5">
                  <FacebookIcon size={26} />
                  <InstagramIcon size={26} />
                  <LinkedInIcon size={26} rounded="circle" />
                  <RedditIcon size={26} />
                </div>
                <p className="mt-2.5 text-[10.5px] font-medium leading-[1.35] text-[var(--text-primary)]/90">
                  Facebook • Instagram
                  <br />
                  LinkedIn • Reddit
                </p>
              </div>

              <FlowArrowBadge
                delayIndex={0}
                active={highlightedStep === 0 || highlightedStep === 1}
                accentColor="#38bdf8"
              />

              {/* 2. Mining Agent */}
              <div
                onMouseEnter={() => setHoveredStep(1)}
                onMouseLeave={() => setHoveredStep(null)}
                style={{ animationDelay: "340ms" }}
                className={`aw-wf-enter relative flex min-w-0 flex-1 cursor-pointer flex-col items-center justify-center rounded-2xl border border-[#7cb5fb] bg-gradient-to-b from-[#e6f1ff] to-[#d6e8ff] px-2.5 pb-4 pt-6 text-center shadow-[0_10px_28px_-12px_rgba(37,99,235,0.22)] transition-all duration-500 ${nodeActiveClass(
                  1,
                  "ring-blue-400/80",
                  "shadow-[0_16px_36px_-8px_rgba(37,99,235,0.38)]"
                )}`}
              >
                <span className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#3b82f6] to-[#2563eb] text-white shadow-md ring-[3px] ring-white">
                  {highlightedStep === 1 && (
                    <span
                      aria-hidden="true"
                      className="aw-wf-badge-ripple pointer-events-none absolute inset-0 rounded-full border border-blue-400"
                    />
                  )}
                  <DatabaseIcon className="h-[19px] w-[19px]" />
                </span>
                <h2 className="text-[13.5px] font-bold text-[var(--text-primary)]">Mining Agent</h2>
                <p className="mt-1.5 text-[11px] leading-[1.35] text-[var(--text-primary)]/85">
                  Finds &amp; extracts
                  <br />
                  prospect data
                </p>
                <span className="absolute -bottom-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full border border-emerald-400/70 bg-[#ebfcf1] px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-800 shadow-sm">
                  <svg viewBox="0 0 16 16" className="h-3 w-3 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3.5 8.5 6.5 11.5 12.5 4.5" />
                  </svg>
                  Data Extracted
                </span>
              </div>

              <FlowArrowBadge
                delayIndex={1}
                active={highlightedStep === 1 || highlightedStep === 2}
                accentColor="#818cf8"
              />

              {/* 3. Lead Qualification Agent */}
              <div
                onMouseEnter={() => setHoveredStep(2)}
                onMouseLeave={() => setHoveredStep(null)}
                style={{ animationDelay: "400ms" }}
                className={`aw-wf-enter relative flex min-w-0 flex-1 cursor-pointer flex-col items-center justify-center rounded-2xl border border-[#b6a6f9] bg-gradient-to-b from-[#f3efff] to-[#e9e3ff] px-2 pb-4 pt-6 text-center shadow-[0_10px_28px_-12px_rgba(109,40,217,0.18)] transition-all duration-500 ${nodeActiveClass(
                  2,
                  "ring-violet-400/80",
                  "shadow-[0_16px_36px_-8px_rgba(109,40,217,0.34)]"
                )}`}
              >
                <span className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#6d28d9] text-white shadow-md ring-[3px] ring-white">
                  {highlightedStep === 2 && (
                    <span
                      aria-hidden="true"
                      className="aw-wf-badge-ripple pointer-events-none absolute inset-0 rounded-full border border-violet-400"
                    />
                  )}
                  <BarChartIcon className="h-[19px] w-[19px]" />
                </span>
                <h2 className="text-[13px] font-bold leading-[1.2] text-[var(--text-primary)]">
                  Lead
                  <br />
                  Qualification Agent
                </h2>
                <p className="mt-1 text-[10.5px] leading-[1.3] text-[var(--text-primary)]/85">
                  Analyzes &amp; classifies
                  <br />
                  leads (Hot/Warm/Cold)
                </p>
                <div className="absolute -bottom-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap">
                  <span className="rounded-md bg-[#e15b64] px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
                    Hot
                  </span>
                  <span className="rounded-md bg-[#fde293] px-2 py-0.5 text-[10px] font-bold text-[#78350f] shadow-xs">
                    Warm
                  </span>
                  <span className="rounded-md bg-[#bae6fd] px-2 py-0.5 text-[10px] font-bold text-[#0c4a6e] shadow-xs">
                    Cold
                  </span>
                </div>
              </div>

              <FlowArrowBadge
                delayIndex={2}
                active={highlightedStep === 2 || highlightedStep === 3}
                accentColor="#34d399"
              />

              {/* 4. Script Agent */}
              <div
                onMouseEnter={() => setHoveredStep(3)}
                onMouseLeave={() => setHoveredStep(null)}
                style={{ animationDelay: "460ms" }}
                className={`aw-wf-enter relative flex min-w-0 flex-1 cursor-pointer flex-col items-center justify-center rounded-2xl border border-[#86e3aa] bg-gradient-to-b from-[#ebfcf1] to-[#d6f5e1] px-2.5 pb-3.5 pt-6 text-center shadow-[0_10px_28px_-12px_rgba(22,163,74,0.18)] transition-all duration-500 ${nodeActiveClass(
                  3,
                  "ring-emerald-400/80",
                  "shadow-[0_16px_36px_-8px_rgba(22,163,74,0.34)]"
                )}`}
              >
                <span className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#22c55e] to-[#16a34a] text-white shadow-md ring-[3px] ring-white">
                  {highlightedStep === 3 && (
                    <span
                      aria-hidden="true"
                      className="aw-wf-badge-ripple pointer-events-none absolute inset-0 rounded-full border border-emerald-400"
                    />
                  )}
                  <ScriptDocIcon className="h-[19px] w-[19px]" />
                </span>
                <h2 className="text-[13.5px] font-bold text-[var(--text-primary)]">Script Agent</h2>
                <p className="mt-1.5 text-[10.8px] leading-[1.35] text-[var(--text-primary)]/85">
                  Generates personalized
                  <br />
                  scripts for AI &amp;
                  <br />
                  manual calls
                </p>
              </div>

              <FlowArrowBadge
                delayIndex={3}
                active={highlightedStep === 3 || highlightedStep === 4}
                accentColor="#38bdf8"
              />

              {/* 5. AI Calling Agent */}
              <div
                onMouseEnter={() => setHoveredStep(4)}
                onMouseLeave={() => setHoveredStep(null)}
                style={{ animationDelay: "520ms" }}
                className={`aw-wf-enter relative flex min-w-0 flex-1 cursor-pointer flex-col items-center justify-center rounded-2xl border border-[#82bcfb] bg-gradient-to-b from-[#e8f3ff] to-[#d7e9ff] px-2.5 pb-3.5 pt-6 text-center shadow-[0_10px_28px_-12px_rgba(37,99,235,0.2)] transition-all duration-500 ${nodeActiveClass(
                  4,
                  "ring-sky-400/85",
                  "shadow-[0_16px_36px_-8px_rgba(37,99,235,0.38)]"
                )}`}
              >
                <span className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#3b82f6] to-[#2563eb] text-white shadow-md ring-[3px] ring-white">
                  {highlightedStep === 4 && (
                    <span
                      aria-hidden="true"
                      className="aw-wf-badge-ripple pointer-events-none absolute inset-0 rounded-full border border-sky-400"
                    />
                  )}
                  <PhoneIcon className="h-[18px] w-[18px]" />
                </span>
                <h2 className="text-[13.5px] font-bold text-[var(--text-primary)]">
                  AI Calling Agent
                </h2>
                <p className="mt-1.5 text-[10.8px] leading-[1.35] text-[var(--text-primary)]/85">
                  Calls leads and
                  <br />
                  conducts intelligent
                  <br />
                  conversations
                </p>
              </div>

              <FlowArrowBadge
                delayIndex={4}
                active={highlightedStep === 4 || highlightedStep === 5}
                accentColor="#a78bfa"
              />

              {/* 6. Follow-up Agent */}
              <div
                onMouseEnter={() => setHoveredStep(5)}
                onMouseLeave={() => setHoveredStep(null)}
                style={{ animationDelay: "580ms" }}
                className={`aw-wf-enter relative flex min-w-0 flex-1 cursor-pointer flex-col items-center justify-center rounded-2xl border border-[#bbaaf9] bg-gradient-to-b from-[#f3efff] to-[#e9e3ff] px-2.5 pb-3.5 pt-6 text-center shadow-[0_10px_28px_-12px_rgba(124,58,237,0.16)] transition-all duration-500 ${nodeActiveClass(
                  5,
                  "ring-purple-400/80",
                  "shadow-[0_16px_36px_-8px_rgba(124,58,237,0.34)]"
                )}`}
              >
                <span className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#6d28d9] text-white shadow-md ring-[3px] ring-white">
                  {highlightedStep === 5 && (
                    <span
                      aria-hidden="true"
                      className="aw-wf-badge-ripple pointer-events-none absolute inset-0 rounded-full border border-purple-400"
                    />
                  )}
                  <CalendarIcon className="h-[18px] w-[18px]" />
                </span>
                <h2 className="text-[13.5px] font-bold text-[var(--text-primary)]">
                  Follow-up Agent
                </h2>
                <p className="mt-1.5 text-[10.8px] leading-[1.35] text-[var(--text-primary)]/85">
                  Creates follow-ups
                  <br />
                  and next actions
                </p>
              </div>

              <FlowArrowBadge
                delayIndex={5}
                active={highlightedStep === 5 || highlightedStep === 6}
                accentColor="#fb7185"
              />

              {/* 7. Communication Agent */}
              <div
                onMouseEnter={() => setHoveredStep(6)}
                onMouseLeave={() => setHoveredStep(null)}
                style={{ animationDelay: "640ms" }}
                className={`aw-wf-enter relative flex min-w-0 flex-1 cursor-pointer flex-col items-center justify-center rounded-2xl border border-[#f59cb4] bg-gradient-to-b from-[#fff0f4] to-[#fde1e8] px-2.5 pb-3.5 pt-6 text-center shadow-[0_10px_28px_-12px_rgba(225,29,72,0.16)] transition-all duration-500 ${nodeActiveClass(
                  6,
                  "ring-rose-400/80",
                  "shadow-[0_16px_36px_-8px_rgba(225,29,72,0.34)]"
                )}`}
              >
                <span className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#f43f5e] to-[#ec4899] text-white shadow-md ring-[3px] ring-white">
                  {highlightedStep === 6 && (
                    <span
                      aria-hidden="true"
                      className="aw-wf-badge-ripple pointer-events-none absolute inset-0 rounded-full border border-rose-400"
                    />
                  )}
                  <MailIcon className="h-[19px] w-[19px]" />
                </span>
                <h2 className="text-[13.5px] font-bold text-[var(--text-primary)]">
                  Communication Agent
                </h2>
                <p className="mt-1.5 text-[10.8px] leading-[1.35] text-[var(--text-primary)]/85">
                  Sends WhatsApp
                  <br />
                  templates &amp; emails
                  <br />
                  automatically
                </p>
              </div>
            </div>

            {/* Bottom Curved Animated Data Conduits + Central CRM System Pill */}
            <WorkflowLoopConnector isSyncing={highlightedStep === 7} />
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*                          Our AI Agents Row                       */}
        {/* ---------------------------------------------------------------- */}
        <section id="agents" className="mt-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                Our AI Agents
              </h2>
              <p className="text-[12px] text-[var(--text-secondary)]">
                Specialized AI agents working together for end-to-end sales automation.
              </p>
            </div>
            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-indigo-200 bg-white px-4 py-1.5 text-[12.5px] font-semibold text-[#1e3a8a] shadow-xs transition hover:border-indigo-300 hover:bg-indigo-50/70"
            >
              <span>Explore All Agents</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-7">
            {agentCards.map((agent) => (
              <div
                key={agent.id}
                className="flex items-start gap-2.5 rounded-xl border border-slate-200/85 bg-white/95 p-2.5 shadow-[var(--shadow-card)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-lavender)] hover:shadow-[var(--shadow-card-hover)]"
              >
                <span
                  style={{ backgroundColor: agent.tileBg, color: agent.tileFg }}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                >
                  {agent.icon}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[12px] font-bold leading-snug text-[var(--text-primary)]">
                    {agent.title}
                  </h3>
                  <p className="mt-0.5 text-[10.5px] leading-[1.3] text-[var(--text-secondary)]">
                    {agent.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*                  3-Column Live Product Showcase                  */}
        {/* ---------------------------------------------------------------- */}
        <section className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-[1.18fr_1.02fr_1fr]">
          {/* Card 1: CRM Dashboard (Live View) */}
          <article className="flex flex-col rounded-2xl border border-[#e0e7ff] bg-white/95 p-3 shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between gap-2 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="text-[var(--brand-indigo)]">
                  <BarChartIcon className="h-[18px] w-[18px]" />
                </span>
                <h3 className="text-[14.5px] font-bold text-[var(--text-primary)]">
                  CRM Dashboard{" "}
                  <span className="text-[12px] font-normal text-[var(--text-secondary)]">
                    (Live View)
                  </span>
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700 ring-1 ring-emerald-200/80">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Live Data
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <div className="rounded-xl border border-blue-100 bg-gradient-to-br from-[#eff6ff] to-[#e7f0ff] px-2.5 py-2">
                <div className="text-[10px] font-semibold text-[#1d4ed8]">Total Leads</div>
                <div className="mt-0.5 flex items-baseline gap-1">
                  <span className="text-[15.5px] font-bold tracking-tight text-[var(--text-primary)] tabular-nums">
                    12,480
                  </span>
                  <span className="text-[9.5px] font-bold text-emerald-600">↗ +18%</span>
                </div>
              </div>
              <div className="rounded-xl border border-rose-100 bg-gradient-to-br from-[#fff1f2] to-[#ffe4e6] px-2.5 py-2">
                <div className="text-[10px] font-semibold text-rose-700">Hot Leads</div>
                <div className="mt-0.5 text-[15.5px] font-bold tracking-tight text-[var(--text-primary)] tabular-nums">
                  2,360
                </div>
              </div>
              <div className="rounded-xl border border-amber-100 bg-gradient-to-br from-[#fffbeb] to-[#fef3c7] px-2.5 py-2">
                <div className="text-[10px] font-semibold text-amber-800">Warm Leads</div>
                <div className="mt-0.5 text-[15.5px] font-bold tracking-tight text-[var(--text-primary)] tabular-nums">
                  4,120
                </div>
              </div>
              <div className="rounded-xl border border-sky-100 bg-gradient-to-br from-[#f0f9ff] to-[#e0f2fe] px-2.5 py-2">
                <div className="text-[10px] font-semibold text-sky-800">Cold Leads</div>
                <div className="mt-0.5 text-[15.5px] font-bold tracking-tight text-[var(--text-primary)] tabular-nums">
                  5,680
                </div>
              </div>
            </div>

            <div className="mt-2.5 grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-[0.98fr_1.12fr]">
              <div className="rounded-xl border border-slate-200/80 bg-[#fbfcff] p-2.5">
                <h4 className="text-[11px] font-bold text-[var(--text-primary)]">Lead Pipeline</h4>
                <div className="mt-2 flex flex-col gap-1">
                  {FUNNEL_STAGES.map((stage) => (
                    <div key={stage.label} className="grid grid-cols-[1fr_42px] items-center gap-2">
                      <div className="flex justify-center">
                        <div
                          style={{
                            width: stage.width,
                            background: stage.gradient,
                            clipPath: stage.clipPath,
                          }}
                          className="flex h-[18px] items-center justify-center text-[9.5px] font-semibold text-white"
                        >
                          {stage.label}
                        </div>
                      </div>
                      <span className="text-right text-[10.5px] font-bold text-[var(--text-primary)] tabular-nums">
                        {stage.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200/80 bg-[#fbfcff] p-2.5">
                <div className="flex items-start justify-between">
                  <h4 className="text-[11px] font-bold text-[var(--text-primary)]">
                    AI Calls Overview
                  </h4>
                  <div className="text-right leading-none">
                    <div className="text-[14.5px] font-bold text-[var(--text-primary)] tabular-nums">
                      5,320
                    </div>
                    <div className="mt-0.5 text-[8.5px] font-medium text-[var(--text-secondary)]">
                      Calls Completed
                    </div>
                  </div>
                </div>
                <CallsOverviewChart />
              </div>
            </div>
          </article>

          {/* Card 2: AI Calling Experience */}
          <article className="flex flex-col rounded-2xl border border-[#e0e7ff] bg-white/95 p-3 shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between gap-2 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="text-[var(--brand-blue)]">
                  <PhoneIcon className="h-[17px] w-[17px]" />
                </span>
                <h3 className="text-[14.5px] font-bold text-[var(--text-primary)]">
                  AI Calling Experience
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700 ring-1 ring-emerald-200/80">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isCallEnded ? "bg-rose-500" : isCallPaused ? "bg-amber-500" : "bg-emerald-500"
                  }`}
                />
                {isCallEnded ? "Call Ended" : isCallPaused ? "Paused" : "Live Call"}
              </span>
            </div>

            <div className="grid flex-1 grid-cols-1 items-center gap-3 sm:grid-cols-[0.86fr_1.14fr]">
              <div className="flex flex-col items-center justify-center py-1">
                <div className="flex items-center justify-center gap-2">
                  <div className="flex h-8 items-center gap-[3px]">
                    {waveHeightsLeft.map((h, i) => (
                      <span
                        key={i}
                        style={{
                          height: `${h}px`,
                          animationDelay: `${i * 0.11}s`,
                          animationPlayState: isCallPaused || isCallEnded ? "paused" : "running",
                        }}
                        className="aw-bar-live w-[2.5px] rounded-full bg-gradient-to-t from-[#3b82f6] to-[#6366f1]"
                      />
                    ))}
                  </div>

                  <AIAgentHeadsetAvatar />

                  <div className="flex h-8 items-center gap-[3px]">
                    {waveHeightsRight.map((h, i) => (
                      <span
                        key={i}
                        style={{
                          height: `${h}px`,
                          animationDelay: `${i * 0.13}s`,
                          animationPlayState: isCallPaused || isCallEnded ? "paused" : "running",
                        }}
                        className="aw-bar-live w-[2.5px] rounded-full bg-gradient-to-t from-[#3b82f6] to-[#6366f1]"
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-2.5 text-center">
                  <div className="text-[12px] font-bold text-[var(--text-primary)]">
                    {isCallEnded
                      ? "Call Completed"
                      : isCallPaused
                      ? "Call Paused"
                      : "AI Call in Progress..."}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-[var(--text-secondary)] tabular-nums">
                    {formatTime(callSeconds)} / 03:00
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2.5">
                  <button
                    type="button"
                    aria-label={isMuted ? "Unmute microphone" : "Mute microphone"}
                    onClick={() => setIsMuted((m) => !m)}
                    className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition ${
                      isMuted
                        ? "border-indigo-300 bg-indigo-100 text-indigo-700"
                        : "border-slate-200 bg-[#edf2ff] text-[var(--text-primary)] hover:bg-indigo-100"
                    }`}
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                      <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3Z" />
                      <path d="M18 11a1 1 0 1 0-2 0 4 4 0 1 1-8 0 1 1 0 1 0-2 0 6 6 0 0 0 5 5.91V20H9a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2h-2v-3.09A6 6 0 0 0 18 11Z" />
                      {isMuted && (
                        <line x1="4" y1="4" x2="20" y2="20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                      )}
                    </svg>
                  </button>

                  <button
                    type="button"
                    aria-label={isCallPaused ? "Resume call" : "Pause call"}
                    onClick={() => {
                      if (isCallEnded) {
                        setIsCallEnded(false);
                        setCallSeconds(INITIAL_CALL_SECONDS);
                        setIsCallPaused(false);
                      } else {
                        setIsCallPaused((p) => !p);
                      }
                    }}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-[#edf2ff] text-[var(--text-primary)] transition hover:bg-indigo-100"
                  >
                    {isCallPaused || isCallEnded ? (
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                        <path d="M7 5.5v13l11-6.5L7 5.5Z" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                        <rect x="6.5" y="5.5" width="4" height="13" rx="1" />
                        <rect x="13.5" y="5.5" width="4" height="13" rx="1" />
                      </svg>
                    )}
                  </button>

                  <button
                    type="button"
                    aria-label={isCallEnded ? "Restart call" : "End call"}
                    onClick={() => {
                      if (isCallEnded) {
                        setIsCallEnded(false);
                        setIsCallPaused(false);
                        setCallSeconds(INITIAL_CALL_SECONDS);
                      } else {
                        setIsCallEnded(true);
                      }
                    }}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#f43f5e] to-[#dc2626] text-white shadow-md transition hover:brightness-105"
                  >
                    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor">
                      <path d="M12 9c-3.04 0-5.85.99-8.13 2.66a1.5 1.5 0 0 0-.31 2.09l1.39 1.78a1.5 1.5 0 0 0 2.08.29l1.9-1.45a1 1 0 0 0 .39-.79v-2.18a11.3 11.3 0 0 1 5.36 0v2.18c0 .31.14.6.39.79l1.9 1.45a1.5 1.5 0 0 0 2.08-.29l1.39-1.78a1.5 1.5 0 0 0-.31-2.09A13.86 13.86 0 0 0 12 9Z" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200/80 bg-[#fbfcff] p-2.5 shadow-2xs">
                <h4 className="text-[11px] font-bold text-[var(--text-primary)]">Live Transcript</h4>
                <div className="mt-2 flex flex-col gap-2">
                  {TRANSCRIPT_MESSAGES.map((msg, idx) => (
                    <div key={idx} className="flex items-start gap-1.5">
                      <span
                        className={`mt-0.5 inline-flex shrink-0 items-center justify-center rounded-md px-1.5 py-0.5 text-[9px] font-bold ${
                          msg.sender === "AI"
                            ? "min-w-[24px] bg-[#2563eb] text-white"
                            : "bg-[#f59e0b] text-white"
                        }`}
                      >
                        {msg.sender}
                      </span>
                      <div
                        className={`flex-1 rounded-lg px-2 py-1.5 text-[10px] font-medium leading-[1.35] ${
                          msg.sender === "AI"
                            ? "bg-[#edf2ff] text-[var(--text-primary)]"
                            : "bg-[#fef3c7]/80 text-[var(--text-primary)]"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* Card 3: Automated Communication */}
          <article className="flex flex-col rounded-2xl border border-[#e0e7ff] bg-white/95 p-3 shadow-[var(--shadow-card)]">
            <div className="flex items-center gap-2 pb-2.5">
              <span className="text-[var(--brand-indigo)]">
                <PaperPlaneIcon className="h-[17px] w-[17px]" />
              </span>
              <h3 className="text-[14.5px] font-bold text-[var(--text-primary)]">
                Automated Communication
              </h3>
            </div>

            <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div className="flex flex-col rounded-xl border border-slate-200/80 bg-[#fbfcff] p-2.5">
                <div className="flex items-center gap-1.5">
                  <WhatsAppIcon size={17} />
                  <span className="text-[10.5px] font-bold text-[var(--text-primary)]">
                    WhatsApp (Template)
                  </span>
                </div>
                <div className="mt-2 flex flex-1 flex-col justify-between rounded-xl border border-emerald-200/70 bg-[#e2f9dc] p-2.5 text-[10.2px] leading-[1.4] text-slate-900">
                  <div>
                    <p className="font-medium">Hi Rahul ji,</p>
                    <p className="mt-1">
                      As discussed on the call, here are the details of our AI CRM solution.
                      Let&apos;s schedule a quick demo.
                    </p>
                  </div>
                  <div className="mt-3 flex items-end justify-between gap-1">
                    <span className="font-medium text-slate-800">– AI WorksForce</span>
                    <span className="inline-flex shrink-0 items-center gap-0.5 text-[8.5px] font-medium text-slate-500">
                      11:24 AM
                      <svg viewBox="0 0 18 12" className="h-2.5 w-3.5 text-sky-500" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1.5 6.5l3 3 6-7" />
                        <path d="M6.5 6.5l3 3 6-7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col rounded-xl border border-slate-200/80 bg-[#fbfcff] p-2.5">
                <div className="flex items-center gap-1.5">
                  <GmailIcon size={17} />
                  <span className="text-[10.5px] font-bold text-[var(--text-primary)]">
                    Email (Follow-up)
                  </span>
                </div>
                <div className="mt-2 flex-1 rounded-xl border border-slate-200/70 bg-white p-2.5 text-[10px] leading-[1.4] text-[var(--text-primary)]">
                  <p className="font-bold text-[var(--text-primary)]">
                    Subject: As Discussed – AI CRM Demo
                  </p>
                  <p className="mt-1.5 text-slate-700">Hi Rahul,</p>
                  <p className="mt-0.5 text-slate-700">
                    Thank you for your time on the call. Please find the details of our AI CRM
                    solution...
                  </p>
                  <p className="mt-2.5 font-bold text-[var(--text-primary)]">
                    Best Regards,
                    <br />
                    AI WorksForce
                  </p>
                </div>
              </div>
            </div>
          </article>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/*                    One Lead – Complete Journey                   */}
        {/* ---------------------------------------------------------------- */}
        <section className="mt-3.5 rounded-2xl border border-[#e0e7ff] bg-white/95 px-4 py-3 shadow-[var(--shadow-card)]">
          <div className="flex items-center gap-1.5 pb-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-purple-100 text-[#6d28d9]">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
                <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5Z" />
              </svg>
            </span>
            <h3 className="text-[14.5px] font-bold text-[var(--text-primary)]">
              One Lead – Complete Journey
            </h3>
          </div>

          <div className="overflow-x-auto pb-1">
            <div className="flex min-w-[1060px] items-center gap-5">
              <div className="flex w-[245px] shrink-0 items-center justify-between gap-2.5 border-r border-slate-200 pr-5">
                <div className="flex items-center gap-2.5">
                  <RahulAvatar />
                  <div className="min-w-0">
                    <div className="text-[13px] font-bold leading-tight text-[var(--text-primary)]">
                      Rahul Sharma
                    </div>
                    <div className="mt-0.5 text-[10px] text-[var(--text-secondary)]">
                      Business Owner • IT Services
                    </div>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[#e1495b] px-2.5 py-0.5 text-[10px] font-bold text-white shadow-xs">
                  Hot Lead
                </span>
              </div>

              <div className="relative flex flex-1 items-start justify-between">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-6 right-6 top-[14px] h-[1.5px] bg-gradient-to-r from-emerald-300 via-emerald-400 to-emerald-400"
                />

                {journeySteps.map((step) => (
                  <div
                    key={step.id}
                    className="relative z-10 flex flex-1 flex-col items-center px-1 text-center"
                  >
                    <div className="relative flex h-7 items-center justify-center rounded-lg bg-white px-1">
                      {step.icon}
                      <span className="absolute -left-5 top-1/2 -translate-y-1/2">
                        <CheckBadge size="sm" />
                      </span>
                    </div>
                    <div className="mt-1.5 text-[11px] font-bold leading-tight text-[var(--text-primary)]">
                      {step.title}
                    </div>
                    <div className="mt-0.5 text-[10px] leading-tight text-[var(--text-secondary)]">
                      {step.subtitle}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}