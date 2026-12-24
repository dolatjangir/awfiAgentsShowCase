"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  Menu,
  X,
  Bot,
  Phone,
  MessageSquare,
  Users,
  BrainCircuit,
  Workflow,
  Building2,
  GraduationCap,
  HeartPulse,
  ShoppingCart,
  BriefcaseBusiness,
  BarChart3,
  FileText,
  BookOpen,
  Newspaper,
  Headphones,
  Sparkles,
  PlayCircle,
  CalendarCheck,
  Mail,
  ShieldCheck,
  Database,
  TrendingUp,
  FileSpreadsheet,
  Target,
  Layers,
  Clock,
  type LucideIcon,
} from "lucide-react";

/* =========================================
   TYPES
========================================= */

type MenuItem = {
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
  image?: string;
};

type MenuCategory = {
  id: string;
  label: string;
  icon: LucideIcon;
  description: string;
  items: MenuItem[];
  extraItems?: MenuItem[];
};

/* =========================================
   BRAND LOGO
========================================= */

function BrandLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <img
        src="/awfi-logo.png"
        alt="AI WorksForce Logo"
        className="h-12 w-12 object-contain"
      />

      <span className="text-[21px] font-bold tracking-tight text-[#101944]">
        AI WorksForce
      </span>
    </div>
  );
}

/* =========================================
   MEGA MENU DATA
========================================= */

const coreAgentItems: MenuItem[] = [
  {
    label: "Data Mining Agent",
    description: "Research, insights and data intelligence.",
    href: "/ai-agents/data-mining-agent",
    icon: Phone,
    image: "/img-1.png",
  },
  {
    label: "Lead Qualification Agent",
    description: "Qualify leads and schedule appointments.",
    href: "/ai-agents/lead-qualification-agent",
    icon: MessageSquare,
    image: "/img-2.png",
  },
  {
    label: "Ai Script Agent",
    description: "Qualify leads and create personalized scripts.",
    href: "/ai-agents/ai-script-agent",
    icon: Users,
    image: "/img-3.png",
  },
  {
    label: "AI Calling Agent",
    description: "Automate inbound and outbound calls.",
    href: "/ai-agents/ai-calling-agent",
    icon: BrainCircuit,
    image: "/img-4.png",
  },
  {
    label: "AI Follow-up Agent",
    description: "Deliver intelligent follow-ups and nurture leads.",
    href: "/ai-agents/ai-follow-up-agent",
    icon: Headphones,
    image: "/img-555.png",
  },
  {
    label: "Ai Genie Agent",
    description: "Build agents for Enquiry about leads",
    href: "/ai-agents/ai-genie-agent",
    icon: Sparkles,
    image: "/img-6.png",
  },
];

const moreAgentItems: MenuItem[] = [
  {
    label: "Appointment Booking Agent",
    description: "Sync calendars, confirm slots, and reduce no-shows.",
    href: "/ai-agents/appointment-booking-agent",
    icon: CalendarCheck,
  },
  {
    label: "Email Outreach Agent",
    description: "Send personalized cold and warm email sequences.",
    href: "/ai-agents/email-outreach-agent",
    icon: Mail,
  },
  {
    label: "WhatsApp Concierge Agent",
    description: "Handle instant replies, catalogs, and FAQs on WhatsApp.",
    href: "/ai-agents/whatsapp-concierge-agent",
    icon: MessageSquare,
  },
  {
    label: "CRM Hygiene Agent",
    description: "Deduplicate records, enrich profiles, and log notes.",
    href: "/ai-agents/crm-hygiene-agent",
    icon: Database,
  },
  {
    label: "Proposal & Quote Agent",
    description: "Draft accurate pricing tiers and proposals in seconds.",
    href: "/ai-agents/proposal-quote-agent",
    icon: FileSpreadsheet,
  },
  {
    label: "Deal Intelligence Agent",
    description: "Score pipeline risk and surface next-best actions.",
    href: "/ai-agents/deal-intelligence-agent",
    icon: TrendingUp,
  },
  {
    label: "Account Expansion Agent",
    description: "Spot upsell and cross-sell signals across customers.",
    href: "/ai-agents/account-expansion-agent",
    icon: Target,
  },
  {
    label: "Onboarding Agent",
    description: "Guide new customers through setup and checklists.",
    href: "/ai-agents/onboarding-agent",
    icon: Layers,
  },
  {
    label: "Compliance & QA Agent",
    description: "Audit call transcripts and messages for policy fit.",
    href: "/ai-agents/compliance-qa-agent",
    icon: ShieldCheck,
  },
  {
    label: "Reactivation Agent",
    description: "Re-engage dormant leads with timely offers.",
    href: "/ai-agents/reactivation-agent",
    icon: Clock,
  },
];

const menuCategories: MenuCategory[] = [
  {
    id: "agents",
    label: "AI Agents",
    icon: Bot,
    description: "Intelligent AI agents that work for your business.",
    items: coreAgentItems,
    extraItems: moreAgentItems,
  },
  {
    id: "use-cases",
    label: "Use Cases",
    icon: Building2,
    description: "AI solutions designed for different industries.",
    items: [
      {
        label: "Real Estate",
        description: "Leads, site visits and client follow-ups.",
        href: "/use-cases",
        icon: Building2,
      },
      {
        label: "Recruitment",
        description: "Candidate sourcing and screening.",
        href: "/use-cases",
        icon: Users,
      },
      {
        label: "Education",
        description: "Admissions and student engagement.",
        href: "/use-cases",
        icon: GraduationCap,
      },
      {
        label: "Healthcare",
        description: "Appointments and patient support.",
        href: "/use-cases",
        icon: HeartPulse,
      },
      {
        label: "eCommerce",
        description: "Customer service and order operations.",
        href: "/use-cases",
        icon: ShoppingCart,
      },
      {
        label: "Consulting",
        description: "Research and business intelligence.",
        href: "/use-cases",
        icon: BriefcaseBusiness,
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    icon: BookOpen,
    description: "Learn, explore and grow with AI.",
    items: [
      {
        label: "Blogs & Insights",
        description: "Latest ideas in AI and automation.",
        href: "/resources",
        icon: Newspaper,
      },
      {
        label: "AI Guides",
        description: "Practical guides for AI adoption.",
        href: "/resources",
        icon: BookOpen,
      },
      {
        label: "Documentation",
        description: "Explore platform capabilities.",
        href: "/resources",
        icon: FileText,
      },
      {
        label: "AI Business Assessment",
        description: "Find automation opportunities.",
        href: "/solutions/ai-business-assessment",
        icon: BarChart3,
      },
      {
        label: "About AI WorksForce",
        description: "Get to know our team and vision.",
        href: "/about",
        icon: Users,
      },
      {
        label: "Contact & Support",
        description: "Talk to our team.",
        href: "/contact",
        icon: Headphones,
      },
    ],
  },
];

/* =========================================
   DIRECT NAVIGATION LINKS
========================================= */

const directLinks = [
  { label: "Automation", href: "/automation", icon: Workflow },
  { label: "Showcase", href: "/showcase", icon: PlayCircle },
];

/* =========================================
   MEGA MENU COMPONENT
========================================= */

function MegaMenu({
  activeMenu,
  closeMenu,
  showMoreAgents,
  setShowMoreAgents,
}: {
  activeMenu: string;
  closeMenu: () => void;
  showMoreAgents: boolean;
  setShowMoreAgents: (value: boolean | ((prev: boolean) => boolean)) => void;
}) {
  const activeCategory =
    menuCategories.find((item) => item.id === activeMenu) ??
    menuCategories[0];

  const isAgentsCategory = activeCategory.id === "agents";
  const hasExtraItems = Boolean(activeCategory.extraItems?.length);
  const displayedItems =
    isAgentsCategory && showMoreAgents && activeCategory.extraItems
      ? activeCategory.extraItems
      : activeCategory.items;

  const totalCount =
    activeCategory.items.length + (activeCategory.extraItems?.length ?? 0);

  return (
    <div className="absolute left-1/2 top-full hidden w-[min(1250px,calc(100vw-40px))] -translate-x-1/2 pt-3 xl:block">
      <div className="mega-menu-panel flex max-h-[calc(100dvh-96px)] flex-col overflow-hidden rounded-[24px] border border-indigo-100/80 bg-white shadow-[0_25px_80px_rgba(36,49,112,0.16)]">
        {/* MENU HEADER (PINNED) */}

        <div className="shrink-0 border-b border-indigo-100/70 px-7 py-4">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-8 rounded-full bg-gradient-to-r from-indigo-600 to-blue-500" />

            <span className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
              {isAgentsCategory && showMoreAgents
                ? "Specialized AI Agents (7–16)"
                : `Explore ${activeCategory.label}`}
            </span>
          </div>

          <div className="mt-1.5 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-black tracking-tight text-[#101944]">
                {isAgentsCategory && showMoreAgents
                  ? "More AI Agents"
                  : activeCategory.label}
                <span className="text-indigo-600">.</span>
              </h3>

              <p className="mt-0.5 text-sm text-slate-500">
                {isAgentsCategory && showMoreAgents
                  ? "Additional workflow, outreach, and operations agents ready to deploy."
                  : activeCategory.description}
              </p>
            </div>

            <div className="hidden items-center gap-2.5 sm:flex">
              {isAgentsCategory && hasExtraItems && showMoreAgents && (
                <button
                  type="button"
                  onClick={() => setShowMoreAgents(false)}
                  className="flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-4 py-2 text-xs font-bold text-indigo-700 transition hover:bg-indigo-50"
                >
                  <ChevronLeft size={14} />
                  Core 6 Agents
                </button>
              )}

              <span className="rounded-full bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-700">
                {isAgentsCategory
                  ? `${displayedItems.length} of ${totalCount} Agents`
                  : `${activeCategory.items.length} Solutions`}
              </span>
            </div>
          </div>
        </div>

        {/* MENU ITEMS (SCROLLABLE IF NEEDED) */}

        <div
          key={`${activeCategory.id}-${showMoreAgents ? "more" : "core"}`}
          className={`mega-menu-content grid min-h-0 flex-1 gap-2.5 overflow-y-auto p-5 ${
            isAgentsCategory && showMoreAgents
              ? "grid-cols-2 lg:grid-cols-4"
              : "grid-cols-2 lg:grid-cols-3"
          } lg:gap-3 lg:p-6`}
        >
          {displayedItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="group flex items-start gap-3 rounded-2xl border border-transparent p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-100 hover:bg-indigo-50/70 hover:shadow-[0_8px_25px_rgba(79,70,229,0.07)]"
              >
                {/* IMAGE / ICON */}

                <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 transition-all duration-300 group-hover:shadow-md">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.label}
                      className="h-full w-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-110"
                    />
                  ) : (
                    <Icon size={20} className="text-indigo-600" />
                  )}
                </span>

                {/* TEXT */}

                <span className="min-w-0">
                  <span className="flex items-center gap-1.5 text-[14px] font-bold text-slate-800 transition-colors group-hover:text-indigo-700">
                    {item.label}

                    <ArrowUpRight
                      size={14}
                      className="shrink-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </span>

                  <span className="mt-0.5 block text-[12.5px] leading-[1.45] text-slate-500">
                    {item.description}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>

        {/* MORE AGENTS FOOTER BAR (PINNED) */}

        {isAgentsCategory && hasExtraItems && (
          <div className="flex shrink-0 items-center justify-between border-t border-indigo-100/70 bg-indigo-50/40 px-7 py-3.5">
            <p className="text-xs font-medium text-slate-600">
              {showMoreAgents
                ? "Viewing the additional 10 specialized agents."
                : "Need more coverage? Switch to the other 10 specialized agents."}
            </p>

            <button
              type="button"
              onClick={() => setShowMoreAgents((prev) => !prev)}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700"
            >
              {showMoreAgents ? (
                <>
                  <ChevronLeft size={15} />
                  Back to 6 Core Agents
                </>
              ) : (
                <>
                  More Agents ({activeCategory.extraItems?.length})
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================
   MAIN HEADER
========================================= */

export default function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [visible, setVisible] = useState(true);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileCategory, setMobileCategory] = useState<string | null>(null);
  const [showMoreAgents, setShowMoreAgents] = useState(false);

  const lastScrollY = useRef(0);
  const headerRef = useRef<HTMLElement>(null);

  /* CLOSE MENU */

  const closeMenu = () => {
    setActiveMenu(null);
    setMobileMenu(false);
    setMobileCategory(null);
    setShowMoreAgents(false);
  };

  /* TOGGLE DESKTOP MENU */

  const toggleMenu = (id: string) => {
    setActiveMenu((current) => {
      const next = current === id ? null : id;
      if (next !== "agents") setShowMoreAgents(false);
      return next;
    });
  };

  /* =========================================
     SCROLL DIRECTION DETECTION
  ========================================= */

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const difference = currentScrollY - lastScrollY.current;

      if (currentScrollY < 80) {
        setVisible(true);
      } else if (difference > 5) {
        setVisible(false);
        setActiveMenu(null);
        setMobileMenu(false);
        setMobileCategory(null);
        setShowMoreAgents(false);
      } else if (difference < -5) {
        setVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* =========================================
     OUTSIDE CLICK & ESCAPE KEY
  ========================================= */

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setActiveMenu(null);
        setShowMoreAgents(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  /* =========================================
     HEADER JSX
  ========================================= */

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/80 bg-white/90 backdrop-blur-xl transition-transform duration-300 ease-in-out ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* HEADER BAR */}

      <div className="relative z-20 mx-auto flex h-[70px] max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* LOGO */}

        <Link href="/" className="shrink-0" onClick={closeMenu}>
          <BrandLogo />
        </Link>

        {/* DESKTOP NAVIGATION + MEGA MENU */}

        <div
          className="relative hidden h-full flex-1 items-center justify-center xl:flex"
          onMouseLeave={() => {
            setActiveMenu(null);
            setShowMoreAgents(false);
          }}
        >
          <nav className="flex items-center gap-1">
            {/* HOME */}

            <Link
              href="/"
              onClick={closeMenu}
              className="rounded-full bg-[#ecebff] px-5 py-2.5 text-sm font-bold text-[#3825df]"
            >
              Home
            </Link>

            {/* MEGA MENU LINKS */}

            {menuCategories.map((item) => {
              const Icon = item.icon;
              const isActive = activeMenu === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => {
                    if (item.id !== "agents") setShowMoreAgents(false);
                    setActiveMenu(item.id);
                  }}
                  onFocus={() => {
                    if (item.id !== "agents") setShowMoreAgents(false);
                    setActiveMenu(item.id);
                  }}
                  onClick={() => toggleMenu(item.id)}
                  aria-expanded={isActive}
                  aria-haspopup="true"
                  className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition-all duration-200 ${
                    isActive
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-800 hover:bg-indigo-50 hover:text-indigo-600"
                  }`}
                >
                  <Icon size={17} />

                  {item.label}

                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-300 ${
                      isActive ? "rotate-180" : ""
                    }`}
                  />
                </button>
              );
            })}

            {/* DIRECT LINKS */}

            {directLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className="flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold text-slate-800 transition hover:bg-indigo-50 hover:text-indigo-600"
                >
                  <Icon size={17} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* DESKTOP MEGA MENU */}

          {activeMenu && (
            <MegaMenu
              activeMenu={activeMenu}
              closeMenu={closeMenu}
              showMoreAgents={showMoreAgents}
              setShowMoreAgents={setShowMoreAgents}
            />
          )}
        </div>

        {/* DESKTOP CTA */}

        <div className="hidden shrink-0 xl:block">
          <Link
            href="/book-demo"
            onClick={closeMenu}
            className="bg-brand-gradient shadow-brand-btn flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5"
          >
            Book a Demo
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* MOBILE BUTTON */}

        <button
          type="button"
          onClick={() => {
            setMobileMenu((prev) => !prev);
            setActiveMenu(null);
          }}
          className="rounded-xl border border-indigo-100 p-2 text-indigo-700 xl:hidden"
          aria-label="Toggle navigation"
          aria-expanded={mobileMenu}
        >
          {mobileMenu ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* =========================================
          MOBILE NAVIGATION
      ========================================= */}

      {mobileMenu && (
        <div className="absolute left-0 right-0 top-full max-h-[calc(100dvh-70px)] overflow-y-auto border-t border-indigo-100 bg-white p-5 shadow-xl xl:hidden">
          <nav className="flex flex-col gap-2">
            {/* HOME */}

            <Link
              href="/"
              onClick={closeMenu}
              className="rounded-xl px-4 py-3 text-sm font-bold text-indigo-700 hover:bg-indigo-50"
            >
              Home
            </Link>

            {/* MOBILE CATEGORIES */}

            {menuCategories.map((category) => {
              const Icon = category.icon;
              const isOpen = mobileCategory === category.id;
              const isAgents = category.id === "agents";
              const mobileItems =
                isAgents && showMoreAgents && category.extraItems
                  ? category.extraItems
                  : category.items;

              return (
                <div
                  key={category.id}
                  className="overflow-hidden rounded-xl border border-indigo-100"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setMobileCategory(isOpen ? null : category.id)
                    }
                    className="flex w-full items-center justify-between px-4 py-3.5 text-sm font-bold text-slate-800"
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={19} className="text-indigo-600" />
                      {category.label}
                    </span>

                    <ChevronDown
                      size={17}
                      className={`transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* MOBILE SUBMENU */}

                  {isOpen && (
                    <div className="space-y-1 border-t border-indigo-100 bg-indigo-50/50 p-2">
                      {mobileItems.map((item) => {
                        const ItemIcon = item.icon;

                        return (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={closeMenu}
                            className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white hover:text-indigo-700"
                          >
                            <ItemIcon
                              size={18}
                              className="shrink-0 text-indigo-600"
                            />
                            {item.label}
                          </Link>
                        );
                      })}

                      {isAgents && category.extraItems && (
                        <button
                          type="button"
                          onClick={() => setShowMoreAgents((prev) => !prev)}
                          className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-700"
                        >
                          {showMoreAgents
                            ? "Back to 6 Core Agents"
                            : `More Agents (${category.extraItems.length})`}
                          <ArrowRight size={14} />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {/* DIRECT LINKS */}

            {directLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-slate-800 transition hover:bg-indigo-50"
                >
                  <Icon size={19} className="text-indigo-600" />
                  {item.label}
                </Link>
              );
            })}

            {/* MOBILE CTA */}

            <Link
              href="/book-demo"
              onClick={closeMenu}
              className="bg-brand-gradient mt-2 flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-center text-sm font-bold text-white"
            >
              Book a Demo
              <ArrowRight size={17} />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}