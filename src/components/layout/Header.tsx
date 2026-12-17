
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  Bot,
  Phone,
  MessageSquare,
  Users,
  BrainCircuit,
  Workflow,
  Zap,
  Database,
  Settings,
  Building2,
  GraduationCap,
  HeartPulse,
  ShoppingCart,
  BriefcaseBusiness,
  BarChart3,
  Megaphone,
  FileText,
  BookOpen,
  Newspaper,
  Headphones,
  Sparkles,
  ShieldCheck,
  Globe,
  PlayCircle,
  type LucideIcon,
} from "lucide-react";

type MenuItem = {
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

type MenuCategory = {
  id: string;
  label: string;
  icon: LucideIcon;
  description: string;
  items: MenuItem[];
  featured: {
    eyebrow: string;
    title: string;
    description: string;
    href: string;
    icon: LucideIcon;
  };
};

function BrandLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <img
        src="/awfi-logo.png"
        alt="AI WorksForce Logo"
        className="h-12 w-12 object-contain"
      />

      <span className="text-[21px] font-extrabold tracking-tight text-[#101944]">
        AI WorksForce
      </span>
    </div>
  );
}

/* =========================================
   MEGA MENU DATA
========================================= */

const menuCategories: MenuCategory[] = [
  {
    id: "agents",
    label: "AI Agents",
    icon: Bot,
    description: "Intelligent agents for your business.",
    items: [
      {
        label: "AI Calling Agent",
        description: "Automate inbound and outbound calls.",
        href: "/ai-agents",
        icon: Phone,
      },
      {
        label: "AI Chat Agent",
        description: "24/7 customer conversations.",
        href: "/ai-agents",
        icon: MessageSquare,
      },
      {
        label: "AI Sales Agent",
        description: "Qualify leads and automate follow-ups.",
        href: "/ai-agents",
        icon: Users,
      },
      {
        label: "AI Research Agent",
        description: "Research, insights and data intelligence.",
        href: "/ai-agents",
        icon: BrainCircuit,
      },
      {
        label: "AI Support Agent",
        description: "Deliver intelligent customer support.",
        href: "/ai-agents",
        icon: Headphones,
      },
      {
        label: "Custom AI Agents",
        description: "Build agents for unique workflows.",
        href: "/ai-agents",
        icon: Sparkles,
      },
    ],
    featured: {
      eyebrow: "INTELLIGENT WORKFORCE",
      title: "Meet your new AI-powered team.",
      description:
        "Deploy intelligent AI agents that work around the clock to handle conversations, sales and business operations.",
      href: "/ai-agents",
      icon: Bot,
    },
  },
  {
    id: "use-cases",
    label: "Use Cases",
    icon: Building2,
    description: "AI solutions for every industry.",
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
    featured: {
      eyebrow: "INDUSTRY SOLUTIONS",
      title: "AI that understands your industry.",
      description:
        "Discover how intelligent automation can simplify operations and create better customer experiences.",
      href: "/use-cases",
      icon: Globe,
    },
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
    featured: {
      eyebrow: "EXPLORE AI",
      title: "Make smarter decisions with AI.",
      description:
        "Explore resources, insights and practical ways to bring AI into your everyday business operations.",
      href: "/resources",
      icon: BrainCircuit,
    },
  },
];

/* =========================================
   MEGA MENU COMPONENT
========================================= */

function MegaMenu({
  activeMenu,
  setActiveMenu,
  closeMenu,
}: {
  activeMenu: string;
  setActiveMenu: (id: string) => void;
  closeMenu: () => void;
}) {
  const activeCategory =
    menuCategories.find((item) => item.id === activeMenu) ??
    menuCategories[0];

  const FeaturedIcon = activeCategory.featured.icon;

  return (
    <div className="absolute left-0 right-0 top-full hidden px-5 pt-4 xl:block sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1450px]">
        <div className="mega-menu-panel overflow-hidden rounded-[26px] border border-indigo-100/80 bg-white/95 shadow-[0_25px_80px_rgba(36,49,112,0.16)] backdrop-blur-2xl">

          <div className="grid min-h-[390px] grid-cols-[255px_1fr]">

            {/* LEFT CATEGORY SIDEBAR */}
            <div className="border-r border-indigo-100/80 bg-gradient-to-b from-indigo-50/80 via-white to-blue-50/60 p-5">

              <div className="mb-5 px-2">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-indigo-500">
                  Explore Platform
                </p>

                <h3 className="mt-1 text-lg font-black text-[#101944]">
                  Discover More
                </h3>
              </div>

              <div className="space-y-2">
                {menuCategories.map((category) => {
                  const Icon = category.icon;
                  const isActive = activeMenu === category.id;

                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setActiveMenu(category.id)}
                      aria-pressed={isActive}
                      className={`group relative flex w-full items-center gap-3 overflow-hidden rounded-2xl p-3 text-left transition-all duration-300 ${
                        isActive
                          ? "bg-white shadow-[0_6px_22px_rgba(79,70,229,0.12)] ring-1 ring-indigo-100"
                          : "hover:bg-white/80"
                      }`}
                    >
                      {isActive && (
                        <span className="absolute bottom-3 left-0 top-3 w-[3px] rounded-r-full bg-gradient-to-b from-indigo-600 to-blue-500" />
                      )}

                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                          isActive
                            ? "bg-brand-gradient text-white shadow-brand-btn"
                            : "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100"
                        }`}
                      >
                        <Icon size={21} />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span
                          className={`block text-[13px] font-extrabold ${
                            isActive
                              ? "text-indigo-700"
                              : "text-slate-800"
                          }`}
                        >
                          {category.label}
                        </span>

                        <span className="mt-0.5 block text-[10px] leading-4 text-slate-500">
                          {category.description}
                        </span>
                      </span>

                      <ArrowUpRight
                        size={15}
                        className={`shrink-0 transition-all ${
                          isActive
                            ? "translate-x-0 opacity-100 text-indigo-600"
                            : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-2xl border border-indigo-100 bg-white/80 p-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={17} className="text-emerald-600" />
                  <span className="text-[11px] font-extrabold text-slate-800">
                    Built for Business
                  </span>
                </div>
                <p className="mt-2 text-[10px] leading-5 text-slate-500">
                  Intelligent solutions designed to scale your operations.
                </p>
              </div>
            </div>

            {/* RIGHT CONTENT AREA */}
            <div className="min-w-0 p-7 lg:p-8">

              <div
                key={activeCategory.id}
                className="mega-menu-content"
              >
                {/* Heading */}
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <div className="mb-2 flex items-center gap-2">
                      <span className="h-1.5 w-6 rounded-full bg-gradient-to-r from-indigo-600 to-blue-500" />

                      <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-indigo-600">
                        Explore {activeCategory.label}
                      </span>
                    </div>

                    <h3 className="text-[25px] font-black tracking-tight text-[#101944]">
                      {activeCategory.label}
                      <span className="text-brand-gradient">.</span>
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      {activeCategory.description}
                    </p>
                  </div>

                  <Link
                    href={
                      activeCategory.items[0]?.href ?? "/"
                    }
                    onClick={closeMenu}
                    className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-indigo-100 bg-white px-4 py-2.5 text-[11px] font-bold text-indigo-700 transition hover:border-indigo-300 hover:bg-indigo-50"
                  >
                    Explore All
                    <ArrowRight size={14} />
                  </Link>
                </div>

                {/* Menu Items */}
                <div className="grid grid-cols-2 gap-3">
                  {activeCategory.items.map((item) => {
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={closeMenu}
                        className="group flex items-start gap-3 rounded-2xl border border-transparent p-3 transition-all duration-200 hover:border-indigo-100 hover:bg-indigo-50/70"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 text-indigo-600 transition-all duration-300 group-hover:scale-105 group-hover:from-indigo-600 group-hover:to-blue-600 group-hover:text-white">
                          <Icon size={19} />
                        </span>

                        <span className="min-w-0 pt-0.5">
                          <span className="flex items-center gap-1 text-[12px] font-extrabold text-slate-800 transition group-hover:text-indigo-700">
                            {item.label}
                            <ArrowUpRight
                              size={12}
                              className="opacity-0 transition group-hover:opacity-100"
                            />
                          </span>

                          <span className="mt-1 block text-[10px] leading-[1.6] text-slate-500">
                            {item.description}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>

                {/* Featured Bottom Card */}
                <div className="relative mt-6 flex items-center justify-between gap-5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#151b57] via-[#3024a6] to-[#2766d9] p-5 text-white">

                  <div className="pointer-events-none absolute -right-8 -top-16 h-40 w-40 rounded-full border border-white/15" />

                  <div className="relative z-10 flex min-w-0 items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 backdrop-blur-md">
                      <FeaturedIcon size={25} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-blue-200">
                        {activeCategory.featured.eyebrow}
                      </p>

                      <h4 className="mt-1 text-sm font-extrabold">
                        {activeCategory.featured.title}
                      </h4>

                      <p className="mt-1 max-w-[470px] text-[10px] leading-5 text-white/75">
                        {activeCategory.featured.description}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={activeCategory.featured.href}
                    onClick={closeMenu}
                    className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-700 transition hover:scale-110"
                    aria-label={`Explore ${activeCategory.label}`}
                  >
                    <ArrowRight size={19} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================
   MAIN HEADER
========================================= */

const directLinks = [
  { label: "Automations", href: "/automations", icon: Workflow },
  { label: "Showcase", href: "/showcase", icon: PlayCircle },
];

export default function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [visible, setVisible] = useState(true);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileCategory, setMobileCategory] = useState<string | null>(null);

  const lastScrollY = useRef(0);
  const headerRef = useRef<HTMLElement>(null);

  const closeMenu = () => {
    setActiveMenu(null);
    setMobileMenu(false);
    setMobileCategory(null);
  };

  // Scroll direction detection
  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const difference = currentScrollY - lastScrollY.current;

      if (currentScrollY < 80) {
        setVisible(true);
      } else if (difference > 5) {
        setVisible(false);
        closeMenu();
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

  // Outside click and Escape key
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setActiveMenu(null);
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

  const toggleMenu = (id: string) => {
    setActiveMenu((current) => (current === id ? null : id));
  };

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

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-1 xl:flex">

          <Link
            href="/"
            onClick={closeMenu}
            className="rounded-full bg-[#ecebff] px-5 py-2 text-sm font-bold text-[#3825df]"
          >
            Home
          </Link>

          {menuCategories.map((item) => {
            const Icon = item.icon;
            const isActive = activeMenu === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleMenu(item.id)}
                aria-expanded={isActive}
                aria-haspopup="true"
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-bold transition-all duration-200 ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-800 hover:bg-indigo-50 hover:text-indigo-600"
                }`}
              >
                <Icon size={16} />
                {item.label}

                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${
                    isActive ? "rotate-180" : ""
                  }`}
                />
              </button>
            );
          })}

          {directLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-bold text-slate-800 transition hover:bg-indigo-50 hover:text-indigo-600"
              >
                <Icon size={16} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* DESKTOP CTA */}
        <div className="hidden xl:block">
          <Link
            href="/contact"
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

      {/* DESKTOP MEGA MENU */}
      {activeMenu && (
        <MegaMenu
          activeMenu={activeMenu}
          setActiveMenu={setActiveMenu}
          closeMenu={closeMenu}
        />
      )}

      {/* MOBILE NAVIGATION */}
      {mobileMenu && (
        <div className="absolute left-0 right-0 top-full max-h-[calc(100dvh-70px)] overflow-y-auto border-t border-indigo-100 bg-white p-5 shadow-xl xl:hidden">

          <nav className="flex flex-col gap-2">
            <Link
              href="/"
              onClick={closeMenu}
              className="rounded-xl px-4 py-3 text-sm font-bold text-indigo-700 hover:bg-indigo-50"
            >
              Home
            </Link>

            {menuCategories.map((category) => {
              const Icon = category.icon;
              const isOpen = mobileCategory === category.id;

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
                    className="flex w-full items-center justify-between px-4 py-3 text-sm font-bold text-slate-800"
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={18} className="text-indigo-600" />
                      {category.label}
                    </span>

                    <ChevronDown
                      size={17}
                      className={`transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="space-y-1 border-t border-indigo-100 bg-indigo-50/50 p-2">
                      {category.items.map((item) => {
                        const ItemIcon = item.icon;

                        return (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={closeMenu}
                            className="flex items-center gap-3 rounded-lg px-3 py-3 text-xs font-semibold text-slate-700 hover:bg-white hover:text-indigo-700"
                          >
                            <ItemIcon size={17} className="text-indigo-600" />
                            {item.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {directLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-slate-800 hover:bg-indigo-50"
                >
                  <Icon size={18} className="text-indigo-600" />
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/contact"
              onClick={closeMenu}
              className="bg-brand-gradient mt-2 flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-center text-sm font-bold text-white"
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
