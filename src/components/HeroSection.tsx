import HeroBackground from "./HeroBackground";


const features = [
  { title: "AI Agents", text: "Do the work for you", icon: <path d="M14 1 3 14h8l-1 9 11-13h-8z" fill="currentColor" stroke="none" /> },
  { title: "Smart CRM", text: "Manage leads & conversations", icon: <path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5" /> },
  { title: "Automation", text: "Build custom workflows", icon: <><circle cx="11" cy="5" r="3" /><circle cx="5" cy="19" r="3" /><circle cx="19" cy="19" r="3" /><path d="m10 8-4 8M13 8l5 8" /></> },
  { title: "Omnichannel", text: "WhatsApp • Email • AI Calling", icon: <path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5" /> },
];

const button =
  "inline-flex h-[calc(37*var(--u))] min-h-11 items-center justify-center gap-[calc(12*var(--u))] rounded-[calc(9*var(--u))] text-[length:max(14px,calc(13*var(--u)))] font-bold transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-600 motion-reduce:transform-none";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden bg-linear-to-b from-[#f9fbff] via-[#f1f6fe] to-[#fbfcff] px-5 py-10 text-center text-[#07072b] [--u:clamp(0.85px,min(0.0977vw,0.17svh),2px)]">
      <HeroBackground />

      <p className="flex items-center gap-2 rounded-full bg-[#d6e4fd] px-[calc(12*var(--u))] py-[calc(4*var(--u))] text-[length:max(12px,calc(11.5*var(--u)))] font-bold">
        <svg viewBox="0 0 24 24" className="size-[1.3em] fill-blue-600" aria-hidden="true">
          <path d="m9 4 2.2 5.8L17 12l-5.8 2.2L9 20l-2.2-5.8L1 12l5.8-2.2zM18 1l1.2 3.3L22.5 5.5l-3.3 1.2L18 10l-1.2-3.3-3.3-1.2 3.3-1.2zM19 15l.9 2.1 2.1.9-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z" />
        </svg>
        AI Agents + CRM + Automation
      </p>

      <h1 className="mt-[calc(12*var(--u))] text-[length:calc(39*var(--u))] font-extrabold leading-[1.02] tracking-[-0.015em]">
        The Complete AI Growth Platform
        <br className="hidden md:block" /> for{" "}
        <span className="bg-linear-to-r from-[#0753f5] from-35% to-[#8b3cf0] bg-clip-text text-transparent">
          Lead to Customer
        </span>{" "}
        Journey
      </h1>

      <p className="mt-[calc(11*var(--u))] text-[length:max(15px,calc(14.2*var(--u)))] font-medium leading-[1.4]">
        Find leads, qualify them, create scripts, talk with them, send follow-ups, and
        <br className="hidden md:block" /> manage everything in a powerful CRM — with AI agents working together.
      </p>

      <div className="mt-[calc(17*var(--u))] flex flex-wrap justify-center gap-[max(12px,calc(17*var(--u)))]">
        <a href="#demo" className={`${button} w-[calc(167*var(--u))] min-w-48 bg-linear-to-br from-[#0a9dff] via-[#0a62fb] to-[#0535f5] text-white shadow-lg shadow-blue-600/25`}>
          Book a Live Demo <span aria-hidden="true" className="text-[1.3em]">→</span>
        </a>
        <a href="#how-it-works" className={`${button} w-[calc(179*var(--u))] min-w-52 border border-[#a9c6fa] bg-white/80 shadow-md shadow-blue-500/10`}>
          <svg viewBox="0 0 24 24" className="size-[1.7em] fill-none stroke-blue-600 stroke-2" aria-hidden="true">
            <circle cx="12" cy="12" r="10.5" />
            <path d="m10 8 6 4-6 4z" className="fill-blue-600" />
          </svg>
          Watch How It Works
        </a>
      </div>

      <ul className="mt-[calc(30*var(--u))] grid grid-cols-2 gap-y-5 text-left lg:flex">
        {features.map((f) => (
          <li key={f.title} className="flex items-center gap-[calc(12*var(--u))] border-[#b7cdf6] px-3 lg:px-[calc(28*var(--u))] lg:not-first:border-l">
            <svg viewBox="0 0 24 24" className="size-[max(24px,calc(27*var(--u)))] shrink-0 fill-none stroke-[#0b55f5] stroke-[2.6] text-[#0b55f5] [stroke-linecap:round] [stroke-linejoin:round]" aria-hidden="true">
              {f.icon}
            </svg>
            <div>
              <h2 className="text-[length:max(13px,calc(13*var(--u)))] font-bold">{f.title}</h2>
              <p className="text-[length:max(11px,calc(11*var(--u)))] font-medium">{f.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useState } from "react";
// import {
//   ArrowRight,
//   ChevronDown,
//   ChevronLeft,
//   ChevronRight,
//   Sparkles,
//   Phone,
//   MessageSquare,
//   Users,
//   BarChart3,
//   Zap,
//   ShieldCheck,
//   Layers,
//   Building2,
//   GraduationCap,
//   HeartPulse,
//   ShoppingCart,
//   BriefcaseBusiness,
//   Settings,
//   Database,
//   Megaphone,
//   Bot,
//   CalendarDays,
//   ClipboardList,
//   Menu,
//   X,
//   PlayCircle,
//   TrendingUp,
//   Quote,
//   Workflow,
//   Headphones,
//   Globe2,
//   FileText,
//   Mail,
// } from "lucide-react";
// import ProjectLabs from "./ProjectLabs";

// const industries = [
//   { name: "Real Estate", icon: Building2 },
//   { name: "Recruitment", icon: Users },
//   { name: "Education", icon: GraduationCap },
//   { name: "Healthcare", icon: HeartPulse },
//   { name: "eCommerce", icon: ShoppingCart },
//   { name: "Consulting", icon: BriefcaseBusiness },
// ];

// const agents = [
//   {
//     title: "AI Calling Agent",
//     description: "Inbound & Outbound Calls",
//     icon: Phone,
//     color: "purple",
//   },
//   {
//     title: "AI Chat Agent",
//     description: "24/7 Support & Enquiries",
//     icon: MessageSquare,
//     color: "blue",
//   },
//   {
//     title: "AI Sales Agent",
//     description: "Lead Gen & Follow-ups",
//     icon: Users,
//     color: "green",
//   },
//   {
//     title: "AI Research Agent",
//     description: "Data, Insights & Reports",
//     icon: BarChart3,
//     color: "purple",
//   },
//   {
//     title: "Workflow Automation",
//     description: "Automate Repetitive Tasks",
//     icon: Zap,
//     color: "amber",
//   },
// ];

// const services = [
//   {
//     title: "AI Operations",
//     description: "End-to-end business process automation",
//     icon: Settings,
//     color: "blue",
//   },
//   {
//     title: "Lead Generation",
//     description: "Find & qualify the right leads, 24/7",
//     icon: Users,
//     color: "purple",
//   },
//   {
//     title: "Customer Operations",
//     description: "24/7 support & engagement",
//     icon: MessageSquare,
//     color: "green",
//   },
//   {
//     title: "AI Marketing",
//     description: "Create, run & optimize campaigns",
//     icon: Megaphone,
//     color: "amber",
//   },
//   {
//     title: "CRM Automation",
//     description: "Sync, update & manage leads",
//     icon: Database,
//     color: "blue",
//   },
//   {
//     title: "Business Intelligence",
//     description: "Turn data into clear, actionable insights",
//     icon: BarChart3,
//     color: "purple",
//   },
// ];

// const workflows = [
//   {
//     title: "WhatsApp Leads → CRM",
//     description: "Capture leads from WhatsApp and auto-create in CRM.",
//     icon: MessageSquare,
//     secondIcon: Users,
//     color: "green",
//     secondColor: "orange",
//   },
//   {
//     title: "Form → Data Enrichment",
//     description: "Collect form responses, enrich data and save to Sheets.",
//     icon: FileText,
//     secondIcon: Database,
//     color: "purple",
//     secondColor: "green",
//   },
//   {
//     title: "AI Follow-up Emails",
//     description: "Send personalized follow-ups and book meetings automatically.",
//     icon: Mail,
//     secondIcon: CalendarDays,
//     color: "red",
//     secondColor: "blue",
//   },
// ];

// const industryCards = [
//   {
//     title: "Real Estate",
//     description: "Automate leads, site visit follow-ups & client support.",
//     img: "/icons/house.png",
//     symbol: "⌂",
//   },
//   {
//     title: "Recruitment",
//     description: "Source, screen & schedule candidates automatically.",
//     img: "/icons/clipboard.png",
//     symbol: "✦",
//   },
//   {
//     title: "Education",
//     description: "Handle enquiries, admissions & student support 24/7.",
//     img: "/icons/graduation-cap.png",
//     symbol: "◆",
//   },
//   {
//     title: "Healthcare",
//     description: "Appointment booking, reminders & support.",
//      img: "/icons/heartbeat-icon.png",
//     symbol: "♥",
//   },
// ];

// const testimonials = [
//   {
//     quote:
//       "AI WorksForce helped us automate 70% of our lead handling. Our team now focuses on closing deals — not follow-ups.",
//     name: "Rohit Sharma",
//     role: "Business Owner, Real Estate",
//     avatar: "RS",
//   },
//   {
//     quote:
//       "The AI agents are easy to set up, highly customizable and have improved our productivity across sales and support.",
//     name: "Neha Verma",
//     role: "Operations Head, Education",
//     avatar: "NV",
//   },
//   {
//     quote:
//       "Our repetitive business processes are now automated. We can focus more on customers and business growth.",
//     name: "Amit Mehta",
//     role: "Business Director",
//     avatar: "AM",
//   },
// ];

// function BrandLogo({ large = false }: { large?: boolean }) {
//   return (
//     <div className={`flex items-center ${large ? "gap-3" : "gap-2.5"}`}>
//       <div
//         className={`relative flex items-center justify-center font-black italic tracking-tighter text-brand-gradient ${
//           large ? "text-6xl" : "text-[34px]"
//         }`}
//       >
//         AW
//       </div>
//       {!large && (
//         <span className="text-[21px] font-extrabold tracking-tight text-[#101944]">
//           AI WorksForce
//         </span>
//       )}
//     </div>
//   );
// }

// export default function HeroSection() {
//   const [mobileMenu, setMobileMenu] = useState(false);
//   const [testimonial, setTestimonial] = useState(0);

//   const nextTestimonial = () => {
//     setTestimonial((current) => (current + 1) % testimonials.length);
//   };

//   const previousTestimonial = () => {
//     setTestimonial(
//       (current) => (current - 1 + testimonials.length) % testimonials.length
//     );
//   };

//   return (
//     <main className="bg-page-backdrop min-h-screen overflow-hidden text-[#10183e]">
  
//       {/* HERO SECTION */}
//       <section className="relative mx-auto max-w-[1500px] px-5 pb-8 pt-9 sm:px-8 lg:px-10 lg:pb-10 lg:pt-22">
//         <div className="grid items-center gap-5 lg:grid-cols-[1.08fr_0.92fr]">
//           {/* Hero content */}
//           <div className="relative z-10">
//             <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-[#e9eaff]/90 px-4 py-1.5 text-xs font-bold text-[#2723aa] shadow-sm">
//               <Sparkles size={15} className="text-indigo-600" />
//               AI Agents & Automation Platform
//             </div>

//             <h1 className="max-w-[720px] text-[38px] font-black leading-[1.08] tracking-[-1.8px] text-[#0c174a] sm:text-5xl lg:text-[clamp(44px,4.1vw,66px)]">
//               Build Your AI Workforce.
//               <br />
//               Automate Operations.
//               <br />
//               <span className="text-brand-gradient">
//                 Scale Your Business.
//               </span>
//             </h1>

//             <div className="ml-[30%] mt-1 hidden h-[5px] w-[220px] -rotate-3 rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 sm:block" />

//             <p className="mt-5 max-w-[570px] text-[15px] leading-[1.65] text-slate-700 sm:text-base">
//               Deploy intelligent AI agents and smart automations to handle
//               sales, support, research and operations — 24/7, with precision.
//             </p>

//             <div className="mt-5 flex flex-wrap gap-3">
//               <Link
//                 href="/contact"
//                 className="bg-brand-gradient shadow-brand-btn flex min-h-[48px] items-center justify-center gap-3 rounded-xl px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-1"
//               >
//                 Book a Free Demo <ArrowRight size={19} />
//               </Link>

//               <Link
//                 href="/showcase"
//                 className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-white/80 px-6 py-3 text-sm font-bold text-slate-900 shadow-sm transition hover:border-indigo-400 hover:bg-indigo-50"
//               >
//                 <PlayCircle size={20} />
//                 Watch Showcase
//               </Link>
//             </div>

//             <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[12px] font-medium text-slate-800 sm:text-[13px]">
//               <span className="flex items-center gap-2">
//                 <Zap size={19} className="fill-indigo-600 text-indigo-600" />
//                 Live in Days
//               </span>
//               <span className="hidden h-4 w-px bg-indigo-200 sm:block" />
//               <span className="flex items-center gap-2">
//                 <Layers size={19} className="text-blue-600" />
//                 100+ Ready Use Cases
//               </span>
//               <span className="hidden h-4 w-px bg-indigo-200 sm:block" />
//               <span className="flex items-center gap-2">
//                 <ShieldCheck size={19} className="text-blue-600" />
//                 Secure & Scalable
//               </span>
//             </div>
//           </div>

//           {/* Hero visual */}
//           <div className="relative mx-auto flex w-full max-w-[620px] items-center justify-center lg:min-h-[360px]">
//             <div className="absolute inset-8 rounded-full bg-indigo-300/20 blur-[80px]" />

//             <div className="relative z-10 w-full">
//               <Image
//                 src="/right-side-hero-img.png"
//                 alt="AI WorksForce intelligent AI robot"
//                 width={750}
//                 height={650}
//                 priority
//                 className="relative z-10 mx-auto h-auto max-h-[430px] w-full object-contain drop-shadow-[0_20px_30px_rgba(79,70,229,0.18)]"
//               />
//             </div>

//             {/* Floating agent cards */}
//             {/* <div className="absolute right-0 top-[4%] z-20 hidden w-[195px] flex-col gap-2.5 sm:flex lg:-right-2">
//               {agents.map((agent) => {
//                 const Icon = agent.icon;
//                 return (
//                   <div
//                     key={agent.title}
//                     className="flex items-center gap-3 rounded-2xl border border-white bg-white/95 p-3 shadow-brand-card backdrop-blur-md transition hover:-translate-x-2"
//                   >
//                     <div
//                       className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
//                         agent.color === "purple"
//                           ? "bg-purple-100 text-purple-700"
//                           : agent.color === "blue"
//                             ? "bg-blue-100 text-blue-700"
//                             : agent.color === "green"
//                               ? "bg-emerald-100 text-emerald-600"
//                               : "bg-orange-100 text-orange-600"
//                       }`}
//                     >
//                       <Icon size={21} fill="currentColor" />
//                     </div>
//                     <div className="min-w-0">
//                       <p className="text-[12px] font-extrabold text-slate-900">
//                         {agent.title}
//                       </p>
//                       <p className="text-[10px] leading-4 text-slate-600">
//                         {agent.description}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div> */}
//           </div>
//         </div>
//       </section>

//       {/* TRUSTED INDUSTRIES */}
//       <section className="relative z-20 mx-auto -mt-1 max-w-[1450px] px-5 sm:px-8 lg:px-10">
//         <div className="flex flex-col items-center justify-between gap-5 rounded-full border border-indigo-100 bg-white/85 px-6 py-4 shadow-[0_8px_25px_rgba(79,70,229,0.08)] backdrop-blur-xl lg:flex-row lg:gap-3 lg:px-10">
//           <div className="text-center text-sm font-extrabold leading-tight text-[#111a49] lg:text-left">
//             Trusted by <span className="text-brand-gradient">20+</span>
//             <br className="hidden lg:block" /> Growing Businesses
//           </div>

//           <div className="hidden h-10 w-px bg-indigo-200 lg:block" />

//           <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-4 lg:justify-between">
//             {industries.map((industry) => {
//               const Icon = industry.icon;
//               return (
//                 <div
//                   key={industry.name}
//                   className="flex items-center gap-2 whitespace-nowrap text-[12px] font-bold text-slate-800"
//                 >
//                   <Icon size={22} className="text-indigo-700" strokeWidth={2.5} />
//                   {industry.name}
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* PLATFORM SECTION */}
//     <ProjectLabs/>

//       {/* AUTOMATION SHOWCASE */}
//       <section className="mx-auto max-w-[1450px] px-5 py-3 sm:px-8 lg:px-16">
//         <div className="rounded-[35px] bg-showcase-surface-middle p-5 shadow-[0_15px_50px_rgba(79,70,229,0.07)] sm:p-7 lg:p-8">
//           <div className="grid items-center gap-5 lg:grid-cols-[1.12fr_2fr]">
//             <div>
//               <span className="inline-flex rounded-full bg-gradient-to-r from-purple-200 to-indigo-200 px-4 py-1.5 text-[14px] font-bold uppercase tracking-wider text-indigo-700">
//                 Automation Showcase
//               </span>

//               <h2 className="mt-3 text-2xl font-bold leading-[1.1] tracking-normal text-[#11183f] sm:text-4xl">
//                 Real Automations.
//                 <br />
//                 Real <span className="text-brand-gradient">Business Impact.</span>
//               </h2>

//               <p className="mt-2 max-w-[330px] text-[14px] leading-relaxed text-slate-700">
//                 Explore ready-to-use AI automations that save time, reduce
//                 costs and drive growth.
//               </p>

//               <Link
//                 href="/automations"
//                 className="bg-brand-gradient mt-4 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white shadow-brand-btn transition hover:-translate-y-1"
//               >
//                 Explore All Automations <ArrowRight size={16} />
//               </Link>
//             </div>

//             <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
//               {workflows.map((workflow) => {
//                 const FirstIcon = workflow.icon;
//                 const SecondIcon = workflow.secondIcon;
//                 return (
//                   <div
//                     key={workflow.title}
//                     className="flex min-h-[165px] flex-col justify-between rounded-[20px] border border-indigo-100 bg-white p-4 shadow-[0_8px_20px_rgba(79,70,229,0.07)] transition hover:-translate-y-1 hover:shadow-brand-card"
//                   >
//                     <div>
//                       <div className="mb-3 flex items-center justify-center gap-3">
//                         <div
//                           className={`flex h-13 w-13 items-center justify-center ${
//                             workflow.color === "green"
//                               ? "text-emerald-500"
//                               : workflow.color === "purple"
//                                 ? "text-purple-700"
//                                 : "text-red-500"
//                           }`}
//                         >
//                           <FirstIcon size={39} strokeWidth={2.3} />
//                         </div>
//                         <ArrowRight size={24} className="text-indigo-600" />
//                         <div
//                           className={`flex h-13 w-13 items-center justify-center ${
//                             workflow.secondColor === "orange"
//                               ? "text-orange-600"
//                               : workflow.secondColor === "green"
//                                 ? "text-emerald-600"
//                                 : "text-blue-600"
//                           }`}
//                         >
//                           <SecondIcon size={37} strokeWidth={2.3} />
//                         </div>
//                       </div>

//                       <h3 className="text-center text-[15px] font-bold text-slate-900">
//                         {workflow.title}
//                       </h3>
//                       <p className="my-1 text-center text-[12px] font-semibold leading-[1.45] text-slate-800">
//                         {workflow.description}
//                       </p>
//                     </div>

//                     <Link
//                       href="/automations"
//                       className="mt-4 flex items-center justify-center gap-2 rounded-full bg-indigo-50 py-2 text-[13px] font-bold text-indigo-700 transition hover:bg-indigo-100"
//                     >
//                       View Workflow <ArrowRight size={14} />
//                     </Link>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* STATISTICS */}
//       <section className="mx-auto max-w-[1370px] px-5 py-3 sm:px-8 lg:px-10">
//         <div className="grid grid-cols-2 gap-4 rounded-full border border-indigo-100 bg-white/80 px-5 py-5 shadow-[0_8px_25px_rgba(79,70,229,0.09)] sm:grid-cols-4 sm:px-8">
//           {[
//             { value: "50+", label: "Automations Deployed", icon: Users },
//             { value: "10+", label: "AI Agents Built", icon: Bot },
//             { value: "10+", label: "Industries Served", icon: Building2 },
//             { value: "2.3×", label: "Avg. Productivity Gain", icon: TrendingUp },
//           ].map((stat, index) => {
//             const Icon = stat.icon;
//             return (
//               <div
//                 key={stat.label}
//                 className={`flex items-center justify-center gap-3 ${
//                   index === 1 || index === 3
//                     ? ""
//                     : "sm:border-r sm:border-indigo-200"
//                 }`}
//               >
//                 <Icon
//                   size={36}
//                   strokeWidth={2.5}
//                   className="shrink-0 text-indigo-600"
//                 />
//                 <div>
//                   <p className="text-2xl font-black leading-none text-[#11183f] sm:text-3xl">
//                     {stat.value}
//                   </p>
//                   <p className="mt-1 text-[10px] font-medium text-slate-700 sm:text-xs">
//                     {stat.label}
//                   </p>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </section>

//       {/* INDUSTRY SECTION */}
//       <section className="mx-auto max-w-[1450px] px-5 pb-6 pt-5 sm:px-8 lg:px-10">
//         <h2 className="mb-3 text-center text-2xl font-black font-bold tracking-tight text-[#10183e] sm:text-3xl">
//           Built for <span className="text-brand-gradient">Every Industry</span> 
//         </h2>

//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
//           {industryCards.map((industry, index) => {
           
//             return (
//               <Link
//                 href="/use-cases"
//                 key={industry.title}
//                 className="group relative flex min-h-[105px] items-center justify-between overflow-hidden rounded-[25px]  bg-showcase-surface-middle p-4 transition hover:-translate-y-1 hover:shadow-brand-card"
//               >
//                 <div className="relative z-10 max-w-[68%]">
//                   <h3 className="text-lg font-bold text-slate-900 ">
//                     {industry.title}
//                   </h3>
//                   <p className="mt-1 text-[12px] leading-[1.2] text-slate-900">
//                     {industry.description}
//                   </p>
//                 </div>

//                 <div
//                   className={`relative flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-2xl transition group-hover:scale-110 ${
//                     index === 0
//                       ? "text-blue-600"
//                       : index === 1
//                         ? "text-purple-600"
//                         : index === 2
//                           ? "text-indigo-600"
//                           : "text-pink-600"
//                   }`}
//                 >
//                   <img src={industry.img} alt={industry.title} className="h-full w-full object-contain" />
//                 </div>
//               </Link>
//             );
//           })}
//         </div>
//       </section>

//       {/* TESTIMONIALS */}
//       <section className="relative mx-auto max-w-[1450px] px-5 pb-7 pt-1 sm:px-8 lg:px-18">
//         <div className="grid items-center gap-5 lg:grid-cols-[1fr_170px_1fr]">
//           <div className="relative rounded-[35px] border border-indigo-50 bg-white/65 p-5 shadow-sm sm:p-6">
//             <Quote
//               size={25}
//               fill="currentColor"
//               className="mb-2 text-indigo-600"
//             />
//             <p className="text-[12px] leading-[1.65] text-slate-900 sm:text-[15px]">
//               {testimonials[testimonial].quote}
//             </p>
//             <div className="mt-4 flex items-center justify-between gap-2">
//               <div className="flex items-center gap-2">
//                 <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-200 to-purple-300 text-xs font-black text-indigo-800">
//                   {testimonials[testimonial].avatar}
//                 </div>
//                 <div>
//                   <p className="text-sm font-bold text-slate-900">
//                     {testimonials[testimonial].name}
//                   </p>
//                   <p className="text-xs text-slate-900">
//                     {testimonials[testimonial].role}
//                   </p>
//                 </div>
//               </div>
//               <div className="whitespace-nowrap text-2xl tracking-tight text-amber-400">
//                 ★★★★★
//               </div>
//             </div>
//           </div>

//           <div className="relative hidden flex-col items-center justify-center lg:flex">
//             <div className="flex h-60 w-60 items-center justify-center">
//                                         <img src="/circuit-globe-icon.png" className="h-full w-full object-contain" />

//             </div>
//             <div className="mt-3 flex gap-2">
//               {testimonials.map((item, index) => (
//                 <button
//                   key={item.name}
//                   onClick={() => setTestimonial(index)}
//                   aria-label={`Show testimonial ${index + 1}`}
//                   className={`h-2.5 rounded-full transition-all ${
//                     testimonial === index
//                       ? "w-7 bg-indigo-600"
//                       : "w-2.5 bg-indigo-200"
//                   }`}
//                 />
//               ))}
//             </div>
//           </div>

//           <div className="relative rounded-[35px] border border-indigo-50 bg-white/65 p-5 shadow-sm sm:p-6">
//             <Quote
//               size={25}
//               fill="currentColor"
//               className="mb-2 text-indigo-600"
//             />
//             <p className="text-[12px] leading-[1.65] text-slate-900 sm:text-[15px]">
//               {testimonials[(testimonial + 1) % testimonials.length].quote}
//             </p>
//             <div className="mt-4 flex items-center justify-between gap-2">
//               <div className="flex items-center gap-2">
//                 <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-pink-100 to-indigo-200 text-xs font-black text-indigo-800">
//                   {testimonials[(testimonial + 1) % testimonials.length].avatar}
//                 </div>
//                 <div>
//                   <p className="text-sm font-bold text-slate-900">
//                     {testimonials[(testimonial + 1) % testimonials.length].name}
//                   </p>
//                   <p className="text-xs text-slate-900">
//                     {testimonials[(testimonial + 1) % testimonials.length].role}
//                   </p>
//                 </div>
//               </div>
//               <div className="whitespace-nowrap text-2xl tracking-tight text-amber-400">
//                 ★★★★★
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Mobile testimonial controls */}
//         <div className="mt-4 flex items-center justify-center gap-4 lg:hidden">
//           <button
//             onClick={previousTestimonial}
//             aria-label="Previous testimonial"
//             className="rounded-full bg-white p-2 shadow-md"
//           >
//             <ChevronLeft size={20} />
//           </button>
//           {testimonials.map((item, index) => (
//             <button
//               key={item.name}
//               onClick={() => setTestimonial(index)}
//               aria-label={`Show testimonial ${index + 1}`}
//               className={`h-2.5 rounded-full ${
//                 testimonial === index ? "w-6 bg-indigo-600" : "w-2.5 bg-indigo-200"
//               }`}
//             />
//           ))}
//           <button
//             onClick={nextTestimonial}
//             aria-label="Next testimonial"
//             className="rounded-full bg-white p-2 shadow-md"
//           >
//             <ChevronRight size={20} />
//           </button>
//         </div>

//         {/* Desktop testimonial controls */}
//         <div className="absolute left-7 top-20 hidden -translate-x-1/2 lg:block">
//           <button
//             onClick={previousTestimonial}
//             aria-label="Previous testimonial"
//             className="rounded-full bg-white p-3 text-indigo-700 shadow-lg transition hover:scale-110"
//           >
//             <ChevronLeft size={22} />
//           </button>
//         </div>
//         <div className="absolute right-7 top-20 hidden translate-x-1/2 lg:block">
//           <button
//             onClick={nextTestimonial}
//             aria-label="Next testimonial"
//             className="rounded-full bg-white p-3 text-indigo-700 shadow-lg transition hover:scale-110"
//           >
//             <ChevronRight size={22} />
//           </button>
//         </div>
//       </section>

//       {/* FINAL CTA */}
//       <section className="mx-auto max-w-[1500px] px-5 pb-6 sm:px-8 lg:px-10">
//         <div className="relative overflow-hidden rounded-[32px] bg-cta-banner px-6 py-8 text-white shadow-[0_15px_40px_rgba(79,70,229,0.25)] sm:px-10 lg:px-14">
//           <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full border border-white/20" />
//           <div className="pointer-events-none absolute -bottom-32 left-20 h-72 w-72 rounded-full border border-white/15" />
//           <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_50%,rgba(255,255,255,0.16),transparent_35%)]" />

//           <div className="relative z-10 grid items-center gap-5 lg:grid-cols-[0.95fr_1fr_auto]">
//             <h2 className="text-3xl font-black leading-[1.1] tracking-tight sm:text-4xl">
//               Ready to Build Your
//               <br />
//               AI Workforce?
//             </h2>

//             <div className="border-l border-white/40 pl-5">
//               <p className="max-w-[360px] text-sm leading-relaxed text-white/95">
//                 Book a personalized demo and see how AI Agents and Automations
//                 can work for your business.
//               </p>
//             </div>

//             <Link
//               href="/contact"
//               className="flex items-center justify-center gap-3 whitespace-nowrap rounded-full bg-white px-6 py-4 text-sm font-extrabold text-indigo-900 shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
//             >
//               <CalendarDays size={19} />
//               Book a Free Demo
//               <ArrowRight size={18} />
//             </Link>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }
