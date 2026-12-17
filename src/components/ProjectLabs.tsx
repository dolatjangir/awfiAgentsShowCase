"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Code2,
  Megaphone,
  BarChart3,
  Image as ImageIcon,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Custom 3D-Style SVG Illustrations (Zero external asset dependencies)       */
/* You can swap any of these with <Image src="/icons/..." /> if preferred.    */
/* -------------------------------------------------------------------------- */

function RobotIllustration() {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-36 w-36 drop-shadow-[0_14px_20px_rgba(234,88,12,0.18)] sm:h-44 sm:w-44"
      aria-hidden="true"
    >
      {/* Sparks */}
      <path
        d="M112 28L104 16M126 24L129 10M138 33L150 24"
        stroke="#EA580C"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Left waving arm */}
      <path
        d="M52 112C38 106 32 94 34 84"
        stroke="#1E293B"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <circle cx="34" cy="80" r="9" fill="#0F172A" />
      {/* Right arm */}
      <path
        d="M130 114C140 120 144 130 141 138"
        stroke="#1E293B"
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* Body */}
      <rect
        x="62"
        y="102"
        width="58"
        height="52"
        rx="22"
        fill="url(#robotBody)"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      {/* Chest Logo */}
      <path
        d="M91 118L82 138H87.5L91 129L94.5 138H100L91 118Z"
        fill="url(#azureBlue)"
      />
      {/* Feet */}
      <rect x="69" y="150" width="16" height="10" rx="5" fill="#1E293B" />
      <rect x="97" y="150" width="16" height="10" rx="5" fill="#1E293B" />
      {/* Antenna */}
      <path d="M91 44V35" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
      <circle cx="91" cy="32" r="5" fill="#F97316" />
      {/* Head */}
      <rect
        x="52"
        y="44"
        width="78"
        height="58"
        rx="24"
        fill="url(#robotHead)"
        stroke="#FFFFFF"
        strokeWidth="2.5"
      />
      {/* Ear pieces */}
      <rect x="44" y="64" width="10" height="20" rx="5" fill="#E2E8F0" />
      <rect x="128" y="64" width="10" height="20" rx="5" fill="#E2E8F0" />
      {/* Visor */}
      <rect x="61" y="54" width="60" height="38" rx="15" fill="#0F172A" />
      {/* Glowing Eyes */}
      <circle cx="77" cy="71" r="5.5" fill="#FACC15" />
      <circle cx="105" cy="71" r="5.5" fill="#FACC15" />
      {/* Smile */}
      <path
        d="M84 82C87 85 95 85 98 82"
        stroke="#94A3B8"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="robotHead" x1="52" y1="44" x2="130" y2="102" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#F1E7DC" />
        </linearGradient>
        <linearGradient id="robotBody" x1="62" y1="102" x2="120" y2="154" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#EDE2D7" />
        </linearGradient>
        <linearGradient id="azureBlue" x1="82" y1="118" x2="100" y2="138" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function MonitorIllustration() {
  return (
    <svg
      viewBox="0 0 130 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-24 w-24 shrink-0 drop-shadow-[0_12px_16px_rgba(13,148,136,0.16)] sm:h-28 sm:w-28"
      aria-hidden="true"
    >
      {/* Stand */}
      <path d="M56 88L51 104H79L74 88H56Z" fill="#94A3B8" />
      <rect x="40" y="102" width="50" height="7" rx="3.5" fill="#CBD5E1" />
      {/* Monitor Frame */}
      <rect
        x="14"
        y="16"
        width="102"
        height="74"
        rx="12"
        transform="rotate(-4 14 16)"
        fill="url(#monitorFrame)"
      />
      {/* Screen */}
      <rect
        x="21"
        y="22"
        width="88"
        height="58"
        rx="7"
        transform="rotate(-4 21 22)"
        fill="url(#monitorScreen)"
      />
      {/* Code Symbols </> */}
      <path
        d="M52 44L41 53L52 61M78 42L89 50L78 59M68 40L61 62"
        stroke="#E2E8F0"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="monitorFrame" x1="14" y1="16" x2="116" y2="90" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E2E8F0" />
          <stop offset="1" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id="monitorScreen" x1="21" y1="22" x2="109" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1E3A5F" />
          <stop offset="1" stopColor="#0F172A" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function ChartArrowIllustration() {
  return (
    <svg
      viewBox="0 0 130 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-24 w-24 shrink-0 drop-shadow-[0_12px_16px_rgba(109,40,217,0.16)] sm:h-28 sm:w-28"
      aria-hidden="true"
    >
      {/* Bars */}
      <rect x="20" y="76" width="16" height="28" rx="4" fill="url(#bar1)" />
      <rect x="44" y="64" width="16" height="40" rx="4" fill="url(#bar2)" />
      <rect x="68" y="50" width="16" height="54" rx="4" fill="url(#bar3)" />
      <rect x="92" y="36" width="16" height="68" rx="4" fill="url(#bar4)" />
      {/* Upward Trend Arrow */}
      <path
        d="M18 62C46 54 74 38 98 16"
        stroke="#F97316"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M84 15L101 13L99 30"
        stroke="#F97316"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="bar1" x1="20" y1="76" x2="36" y2="104" gradientUnits="userSpaceOnUse">
          <stop stopColor="#60A5FA" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id="bar2" x1="44" y1="64" x2="60" y2="104" gradientUnits="userSpaceOnUse">
          <stop stopColor="#818CF8" />
          <stop offset="1" stopColor="#4F46E5" />
        </linearGradient>
        <linearGradient id="bar3" x1="68" y1="50" x2="84" y2="104" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C084FC" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id="bar4" x1="92" y1="36" x2="108" y2="104" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6366F1" />
          <stop offset="1" stopColor="#312E81" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function TargetIllustration() {
  return (
    <svg
      viewBox="0 0 130 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-24 w-24 shrink-0 drop-shadow-[0_12px_16px_rgba(234,88,12,0.18)] sm:h-28 sm:w-28"
      aria-hidden="true"
    >
      {/* Target Rings */}
      <ellipse cx="62" cy="66" rx="34" ry="38" fill="#EA580C" />
      <ellipse cx="60" cy="66" rx="32" ry="36" fill="#F97316" />
      <ellipse cx="60" cy="66" rx="23" ry="26" fill="#FFFFFF" />
      <ellipse cx="60" cy="66" rx="14" ry="16" fill="#F97316" />
      <ellipse cx="60" cy="66" rx="6" ry="7" fill="#FFFFFF" />
      {/* Arrow */}
      <path
        d="M62 65L104 26"
        stroke="#0F766E"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M95 23L106 24L106 35L94 34L95 23Z"
        fill="#14B8A6"
      />
      <circle cx="62" cy="65" r="3.5" fill="#0F766E" />
    </svg>
  );
}

function ClapperboardIllustration() {
  return (
    <svg
      viewBox="0 0 130 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-24 w-24 shrink-0 drop-shadow-[0_12px_16px_rgba(157,23,77,0.18)] sm:h-28 sm:w-28"
      aria-hidden="true"
    >
      {/* Top Clapper */}
      <g transform="rotate(-12 22 36)">
        <rect x="22" y="24" width="84" height="16" rx="4" fill="#6D1D45" />
        <path d="M32 24L40 40H50L42 24H32ZM56 24L64 40H74L66 24H56ZM80 24L88 40H98L90 24H80Z" fill="#FCE7F3" />
      </g>
      {/* Bottom Hinge Bar */}
      <rect x="22" y="42" width="84" height="14" rx="3" fill="#831843" />
      <path d="M34 42L26 56H36L44 42H34ZM58 42L50 56H60L68 42H58ZM82 42L74 56H84L92 42H82Z" fill="#FBCFE8" />
      {/* Board Body */}
      <rect x="22" y="54" width="84" height="52" rx="10" fill="url(#clapperBody)" />
      {/* Play Triangle */}
      <path d="M58 70L76 80L58 90V70Z" fill="#FFFFFF" />
      <defs>
        <linearGradient id="clapperBody" x1="22" y1="54" x2="106" y2="106" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9D174D" />
          <stop offset="1" stopColor="#500724" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Data Configuration                                                         */
/* -------------------------------------------------------------------------- */

const secondaryLabs = [
  {
    title: "Software & SaaS Development Lab",
    description:
      "Develop production-ready web applications, platforms and SaaS products.",
    href: "/labs/software-saas",
    icon: Code2,
    cardBg:
      "bg-gradient-to-br from-[#d9f7ef] via-[#e7faf5] to-[#f4fdfb] border-[#bdeee1]",
    iconBg: "bg-gradient-to-br from-[#14b8a6] to-[#0d9488]",
    btnStyle:
      "border-[#0f766e] text-[#0f766e] hover:bg-[#0f766e] hover:text-white",
    Illustration: MonitorIllustration,
  },
  {
    title: "Digital Marketing Lab",
    description:
      "Learn to grow brands through SEO, ads, social media and marketing automation.",
    href: "/labs/digital-marketing",
    icon: Megaphone,
    cardBg:
      "bg-gradient-to-br from-[#ebe3fe] via-[#f2edff] to-[#faf8ff] border-[#dcd0fc]",
    iconBg: "bg-gradient-to-br from-[#7c3aed] to-[#6d28d9]",
    btnStyle:
      "border-[#5b21b6] text-[#5b21b6] hover:bg-[#5b21b6] hover:text-white",
    Illustration: ChartArrowIllustration,
  },
  {
    title: "Lead Generation & Data Intelligence Lab",
    description:
      "Discover, research and convert business opportunities using data and automation.",
    href: "/labs/lead-generation",
    icon: BarChart3,
    cardBg:
      "bg-gradient-to-br from-[#dcf8ef] via-[#eafbf6] to-[#f5fdfb] border-[#bfeede]",
    iconBg: "bg-gradient-to-br from-[#10b981] to-[#059669]",
    btnStyle:
      "border-[#047857] text-[#047857] hover:bg-[#047857] hover:text-white",
    Illustration: TargetIllustration,
  },
  {
    title: "AI Content & Creative Lab",
    description:
      "Create professional visual content using modern AI tools for business and branding.",
    href: "/labs/ai-content",
    icon: ImageIcon,
    cardBg:
      "bg-gradient-to-r from-purple-600/20 to-indigo-600/20 border-indigo-600/20",
    iconBg: "bg-gradient-to-br from-[#f97360] to-[#ea5440]",
    btnStyle:
      "border-[#b91c1c] text-[#991b1b] hover:bg-[#b91c1c] hover:text-white",
    Illustration: ClapperboardIllustration,
  },
];

/* -------------------------------------------------------------------------- */
/* Main Section Component                                                     */
/* -------------------------------------------------------------------------- */

export default function ProjectLabs() {
  return (
    <section className="relative mx-auto max-w-[1450px] px-5 py-10 sm:px-8 lg:px-10 lg:py-14">
      {/* Header */}
      <div className="mx-auto mb-8 max-w-2xl text-center lg:mb-10">
        <div className="mb-2 flex items-center justify-center gap-3">
          <span className="h-[1.5px] w-8 bg-gradient-to-r from-purple-500 to-indigo-500" />
         <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent sm:text-xs">
            Explore &amp; Specialise
          </span>
          <span className="h-[1.5px] w-8 bg-gradient-to-r from-purple-500 to-indigo-500" />
        </div>

        <h2 className="font-serif text-3xl font-extrabold tracking-tight text-[#0d1738] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
          Five Specialised Project Labs
        </h2>

        <p className="mt-2.5 text-sm font-medium text-slate-700 sm:text-[15px]">
          Choose your area of interest and build real-world experience with
          industry-relevant projects.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-[0.92fr_1.04fr_1.04fr] lg:grid-rows-2 lg:gap-5">
        {/* Featured Left Tall Card */}
        <div className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-indigo-600/20 bg-gradient-to-r from-purple-600/20 to-indigo-600/20 p-6 shadow-[0_12px_30px_rgba(234,88,12,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(234,88,12,0.14)] md:col-span-2 lg:col-span-1 lg:row-span-2 lg:p-7">
          {/* Subtle decorative radial glow */}
          <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-orange-200/35 blur-2xl" />

          <div className="relative z-10">
            <div className="mb-5 flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-[#f97316] to-[#ea580c] text-white shadow-md shadow-orange-500/20">
              <Bot size={28} strokeWidth={2.2} />
            </div>

            <h3 className="font-serif text-2xl font-extrabold leading-[1.18] text-[#0d1738] sm:text-[27px]">
              AI Agents &amp;
              <br />
              Automation Lab
            </h3>

            <p className="mt-3 max-w-[260px] text-sm leading-relaxed text-slate-700">
              Build intelligent AI agents, automate workflows and solve real
              business problems.
            </p>
          </div>

          <div className="relative z-10 mt-6 flex items-end justify-between gap-2 pt-2">
            <Link
              href="/labs/ai-agents"
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#f16322] to-[#d9480f] px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(234,88,12,0.3)] transition hover:brightness-110"
            >
              Explore Lab
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>

            <div className="-mb-3 -mr-2 transition-transform duration-300 group-hover:scale-105">
              <RobotIllustration />
            </div>
          </div>
        </div>

        {/* Four Secondary Cards */}
        {secondaryLabs.map((lab) => {
          const Icon = lab.icon;
          const Illustration = lab.Illustration;

          return (
            <div
              key={lab.title}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-[26px] border p-5 shadow-[0_10px_28px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(15,23,42,0.1)] sm:p-6 ${lab.cardBg}`}
            >
              {/* Top Icon + Title */}
              <div className="relative z-10 flex items-start gap-3.5">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-md ${lab.iconBg}`}
                >
                  <Icon size={22} strokeWidth={2.3} />
                </div>

                <h3 className="font-serif text-xl font-extrabold leading-[1.2] text-[#0d1738] sm:text-[22px]">
                  {lab.title}
                </h3>
              </div>

              {/* Bottom Description/CTA + Right Illustration */}
              <div className="relative z-10 mt-3 flex items-end justify-between gap-3">
                <div className="flex flex-col items-start">
                  <p className="max-w-[235px] text-[13px] leading-[1.55] text-slate-700 sm:text-[13.5px]">
                    {lab.description}
                  </p>

                  <Link
                    href={lab.href}
                    className={`mt-4 inline-flex items-center gap-2 rounded-full border bg-white/60 px-4 py-2 text-[13px] font-bold backdrop-blur-sm transition ${lab.btnStyle}`}
                  >
                    Explore Lab
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>

                <div className="-mb-2 -mr-1 transition-transform duration-300 group-hover:scale-105">
                  <Illustration />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}