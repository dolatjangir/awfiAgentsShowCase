
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Instagram,
  Facebook,
  Globe,
} from "lucide-react";

const footerLinks = {
  Platform: [
    { label: "AI Agents", href: "/ai-agents" },
    { label: "Automations", href: "/automations" },
    { label: "Use Cases", href: "/use-cases" },
    { label: "Showcase", href: "/showcase" },
  ],
  Solutions: [
    { label: "AI Workforce", href: "/solutions/ai-workforce" },
    { label: "AI Automation", href: "/solutions/ai-automation" },
    { label: "Business Assessment", href: "/solutions/ai-business-assessment" },
  ],
  Resources: [
    { label: "Resources", href: "/resources" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-indigo-100 bg-page-backdrop">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full bg-indigo-300/15 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-blue-300/15 blur-[100px]" />

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">

        {/* Main Footer */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12 lg:py-16">

          {/* Brand Section */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="text-[38px] font-black italic tracking-tighter text-brand-gradient">
             <img src="/awfi-logo.png" alt="Logo" className="h-14 w-14" />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-[#101944]">
                AI WorksForce
              </span>
            </Link>

            <p className="mt-4 max-w-[340px] text-sm leading-7 text-slate-600">
              Build your AI workforce. Automate operations.
              Empower your business with intelligent AI agents
              and smart automation solutions.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/" },
                { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/" },
                { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/" },
              ].map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-100 bg-white/80 text-indigo-700 shadow-sm transition-all hover:-translate-y-1 hover:border-indigo-300 hover:bg-indigo-50"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link Sections */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="mb-5 text-sm font-extrabold text-[#101944]">
                {heading}
              </h3>

              <ul className="space-y-3.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={13}
                        className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      

        {/* Contact Details */}
        <div className="grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-3">
          <a
            href="tel:+919588049297"
            className="flex items-center gap-3 text-sm text-slate-600 transition hover:text-indigo-600"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Phone size={18} />
            </span>
            <span>
              <span className="block text-xs text-slate-500">Call Us</span>
              <span className="font-bold">+91 95880 49297</span>
            </span>
          </a>

          <Link
            href="/contact"
            className="flex items-center gap-3 text-sm text-slate-600 transition hover:text-indigo-600"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <MapPin size={18} />
            </span>
            <span>
              <span className="block text-xs text-slate-500">Location</span>
              <span className="font-bold">Jaipur, Rajasthan, India</span>
            </span>
          </Link>

          <Link
            href="/contact"
            className="flex items-center gap-3 text-sm text-slate-600 transition hover:text-indigo-600"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Mail size={18} />
            </span>
            <span>
              <span className="block text-xs text-slate-500">Get in Touch</span>
              <span className="font-bold">Contact Our Team</span>
            </span>
          </Link>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-indigo-100 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs font-medium text-slate-500">
            © {new Date().getFullYear()} AWFI Intelligence Private Limited.
            All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold text-slate-500">
            <Link
              href="/privacy-policy"
              className="transition hover:text-indigo-600"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-and-conditions"
              className="transition hover:text-indigo-600"
            >
              Terms & Conditions
            </Link>

            <Link
              href="/contact"
              className="transition hover:text-indigo-600"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
