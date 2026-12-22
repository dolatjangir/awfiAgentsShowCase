// import HeroSection from '@/components/HeroSection';

// export default function HomePage() {
//   return (
//     <main className="min-h-screen w-full bg-[#050b1a]">
//       <HeroSection />
//     </main>
//   );
// }

'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight, AudioLines, Bot, Captions, Check, ChevronDown, FileText, Handshake, Layers, Mail,
  Maximize, MessageCircle, Menu, MessageSquareMore, Phone, Send, Star, BarChart3, PhoneCall, Filter, X, Play, Search, Sparkles, Target, Users,
  Volume2, Workflow, Zap, type LucideIcon,
} from 'lucide-react';

/* Colors come from global.css */
const theme = {
  '--blue': 'var(--brand-blue)',
  '--violet': 'var(--brand-purple)',
  '--ink': 'var(--text-primary)',
} as React.CSSProperties;

const btn = 'inline-flex items-center justify-center gap-3 rounded-xl font-semibold transition hover:-translate-y-0.5';
const primary = `${btn} bg-brand-gradient shadow-brand-btn text-[var(--text-on-brand)]`;
const card = 'rounded-2xl border border-[var(--border-glass)] bg-gradient-to-br from-blue-100/20 to-purple-100 shadow-brand-card';
const pill = 'inline-flex items-center gap-2 rounded-full bg-[var(--bg-lavender-pill)] px-4 py-1 text-[13px] font-bold text-[var(--brand-indigo)]';

const NAV = ['Product', 'AI Agents', 'CRM', 'Automation', 'Solutions', 'Resources', 'Pricing'];
const HAS_MENU = ['Product', 'AI Agents', 'Automation', 'Solutions', 'Resources'];

const FEATURES: [LucideIcon, string, string][] = [
  [Zap, 'Multiple AI Agents', 'Work Together'],
  [Layers, 'Smart CRM', 'Leads, Deals & Follow-ups'],
  [Workflow, 'Automation', 'No Manual Work'],
  [Layers, 'Omnichannel Outreach', 'WhatsApp • Email • AI Calling'],
  [Users, '500+', 'Businesses'],
  [PhoneCall, '3M+', 'Outreach Messages'],
  [BarChart3, '40%+', 'Higher Conversions'],
  [Star, '4.8/5', 'Customer Satisfaction'],
];

const screen = 'relative flex flex-col overflow-hidden border-b border-[var(--border-lavender)] px-8 py-6 lg:h-screen lg:min-h-[560px] lg:py-4';

/* Scales a desktop section so it always fits one viewport. Mobile keeps natural height. */
function Fit({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const b = box.current;
    const i = inner.current;
    if (!b || !i) return;
    const ro = new ResizeObserver(() => {
      const desktop = window.matchMedia('(min-width: 1024px)').matches;
      setScale(desktop ? Math.min(1.35, b.clientHeight / i.offsetHeight, b.clientWidth / i.offsetWidth) : 1);
    });
    ro.observe(b);
    ro.observe(i);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className="relative flex min-h-0 w-full flex-1 items-center justify-center">
      <div ref={inner} className="w-full max-w-[1100px] shrink-0" style={{ transform: `scale(${scale})` }}>{children}</div>
    </div>
  );
}

const Dashes = () => (
  <div aria-hidden="true" className="mt-4 flex justify-center gap-1">
    <i className="h-1 w-6 rounded bg-[var(--blue)]" /><i className="h-1 w-5 rounded bg-[#B9C8F2]" />
  </div>
);

/* Layered wave mesh: each line is interpolated between two guide curves. */
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t);
const curve = ([y0, c1, c2, y1, c3, y2]: number[]) => `M0 ${y0}C110 ${c1} 210 ${c2} 340 ${y1}S600 ${c3} 760 ${y2}`;
const TOP = [210, 90, 300, 400, 520, 380];
const LOW = [470, 330, 360, 450, 500, 560];

function HeroWaves() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="wave" x1="0" x2="1">
          <stop offset="0" style={{ stopColor: 'var(--brand-purple)' }} stopOpacity=".55" />
          <stop offset=".45" style={{ stopColor: 'var(--brand-sky)' }} stopOpacity=".35" />
          <stop offset="1" style={{ stopColor: 'var(--brand-cyan)' }} stopOpacity="0" />
        </linearGradient>
      </defs>
      {['', 'translate(1440 -25) scale(-1 1)'].map((transform, side) => (
        <g key={side} transform={transform}>
          {[0, 0.3, 0.6].map((t) => (
            <path key={t} d={`${curve(mix(TOP, LOW, t))}L760 600L0 600Z`} fill="url(#wave)" opacity=".34" />
          ))}
          {Array.from({ length: 18 }, (_, i) => (
            <path key={i} d={curve(mix(TOP, [330, 260, 210, 520, 420, 470], i / 17))} fill="none" stroke="url(#wave)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
        </g>
      ))}
    </svg>
  );
}

const AGENTS: [LucideIcon, string, string][] = [
  [Search, 'Lead Generation Agent', 'Finds high-intent, relevant leads.'],
  [Target, 'Lead Qualification Agent', 'Checks requirements and classifies leads (Hot, Warm, Cold).'],
  [FileText, 'Script Agent', 'Creates personalized call & message scripts.'],
  [Phone, 'AI Calling Agent', 'Talks with leads using human-like AI voice.'],
  [MessageSquareMore, 'Follow-up Agent', 'Automates follow-ups and updates lead status.'],
  [Layers, 'CRM Agent', 'Keeps all lead data, calls, conversations, and activities in one CRM.'],
];

/* ---------- video diagrams (coordinates follow the mockup) ---------- */

function Box({ x, y, w, h, fill = '#fff', Icon, color, title, sub }: {
  x: number; y: number; w: number; h: number; fill?: string;
  Icon: LucideIcon; color: string; title: string; sub: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={fill} stroke="#D5DCF5" />
      <Icon x={x + 12} y={y + h / 2 - 12} width={24} height={24} color={color} />
      <text x={x + 48} y={y + h / 2 - 3} fontSize="12" fontWeight="700">{title}</text>
      <text x={x + 48} y={y + h / 2 + 12} fontSize="11">{sub}</text>
    </g>
  );
}

function Orb({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 12} fill="#4F6BFF" opacity=".18" />
      <circle cx={cx} cy={cy} r={r} fill="url(#orb)" />
      {[8, 16, 28, 18, 38, 24, 32, 14, 8].map((h, i) => (
        <rect key={i} x={cx - 34 + i * 8} y={cy - h / 2} width="3.5" height={h} rx="2" fill="#fff" />
      ))}
    </g>
  );
}

const Defs = () => (
  <defs>
    <radialGradient id="orb">
      <stop offset="0" stopColor="#0B2A9A" />
      <stop offset=".65" style={{ stopColor: 'var(--brand-indigo)' }} />
      <stop offset="1" stopColor="#8BC4FF" />
    </radialGradient>
  </defs>
);

function Funnel() {
  const rows: [LucideIcon, string, string, string, string][] = [
    [Search, 'Lead Generation', 'Find potential leads', '565,403 857,403 840,454 582,454', '#1291FF'],
    [Target, 'Lead Qualification', 'Check fit & intent', '585,461 837,461 822,510 600,510', '#2F7BFF'],
    [Users, 'Lead Management', 'Hot / Warm / Cold', '600,516 822,516 810,564 613,564', '#5B55F0'],
    [Handshake, 'Conversion', 'Turn leads into customers', '613,570 810,570 795,618 628,618', '#8B3FE8'],
  ];
  return (
    <>
      {rows.map(([Icon, title, sub, points, fill], i) => (
        <g key={title} fill="#fff">
          <polygon points={points} fill={fill} stroke={fill} strokeWidth="6" strokeLinejoin="round" />
          <Icon x={634} y={415 + i * 56} width={28} height={28} color="#fff" />
          <text x="680" y={425 + i * 55} fontSize="13" fontWeight="700">{title}</text>
          <text x="680" y={441 + i * 55} fontSize="11">{sub}</text>
        </g>
      ))}
    </>
  );
}

function Outreach() {
  const rows: [LucideIcon, string, string, string][] = [
    [MessageCircle, 'WhatsApp', 'Bulk & Automated', '#16B85A'],
    [Mail, 'Email', 'Bulk Campaigns', '#0A6CF0'],
    [Phone, 'AI Calling', 'Human-like Calls', '#7338E8'],
  ];
  return (
    <>
      <Defs />
      <path d="M228 768C265 768 250 810 288 810M228 826H278M228 884C265 884 250 842 288 842M415 763C375 763 392 810 360 810M370 826H415M415 880C375 880 392 842 360 842" fill="none" stroke="#5B7CFA" strokeWidth="1.5" />
      {rows.map(([Icon, title, sub, color], i) => {
        const y = [741, 802, 862][i];
        return (
          <g key={title}>
            <g fill="#fff"><Box x={80} y={y} w={148} h={47} fill={color} Icon={Icon} color="#fff" title={title} sub={sub} /></g>
            {i === 2 && (
              <>
                <rect x="415" y="866" width="145" height="36" rx="9" fill="#C9D3FF" />
                <path d="M430 878h110M430 890h76" stroke="#6C7BC4" strokeWidth="5" strokeLinecap="round" />
              </>
            )}
          </g>
        );
      })}
      <rect x="440" y="744" width="122" height="112" rx="9" fill="#E8EEFF" />
      <circle cx="447" cy="745" r="16" fill="#fff" />
      <Bot x={437} y={735} width={20} height={20} color="#2F5BEA" />
      {['Hi! Here are the', 'property options you', 'requested.'].map((line, i) => (
        <text key={line} x="450" y={773 + i * 13} fontSize="10" fontWeight="600" fill="#070B2E">{line}</text>
      ))}
      <rect x="458" y="810" width="94" height="40" rx="4" fill="#8FC3F5" />
      <path d="M466 850v-24l36-9 42 8v25z" fill="#F3EEE6" />
      <path d="M472 830h22v8h-22zM504 827h32v9h-32zM504 841h32v9h-32z" fill="#34557A" />
      <Orb cx={324} cy={826} r={46} />
    </>
  );
}

function Journey() {
  const tag = (x: number, label: string, fill: string, stroke: string) => (
    <g>
      <rect x={x} y="1126" width="55" height="19" rx="9" fill={fill} stroke={stroke} />
      <text x={x + 27} y="1140" fontSize="11" fontWeight="700" textAnchor="middle">{label}</text>
    </g>
  );
  return (
    <>
      <path d="M708 1038v15M708 1094v17M648 1135H546v30M768 1135h103v30M655 1138v26" fill="none" stroke="#C9D6FF" strokeWidth="1.3" />
      <Box x={626} y={999} w={163} h={39} fill="#E3F8E9" Icon={Play} color="#159447" title="New Lead" sub="(Trigger)" />
      <Box x={612} y={1054} w={192} h={40} fill="#EEE7FF" Icon={Bot} color="#6D3BEF" title="Lead Qualification" sub="(AI Agent)" />
      <polygon points="708,1110 768,1137 708,1164 648,1137" fill="#FFF0CF" stroke="#E8C274" />
      <text x="708" y="1145" fontSize="12" fontWeight="700" textAnchor="middle">Qualified?</text>
      {tag(525, 'Yes', '#DDF6E4', '#2EA95B')}
      {tag(829, 'No', '#FFE0E0', '#E06060')}
      <Box x={468} y={1165} w={122} h={41} fill="#F0EAFF" Icon={Phone} color="#7338E8" title="AI Call" sub="(with Script)" />
      <Box x={604} y={1165} w={146} h={41} fill="#E6F8EC" Icon={MessageCircle} color="#16B85A" title="Send WhatsApp" sub="(Thank You)" />
      <Box x={794} y={1165} w={154} h={41} fill="#EAF1FF" Icon={Mail} color="#0A6CF0" title="Email Follow-up" sub="(Nurture)" />
    </>
  );
}

/* Shows the real <video> when src is given, otherwise the designed preview. */

function VideoCard({
  src,
  viewBox,
  time,
  children,
}: {
  src?: string;
  viewBox: string;
  time: string;
  children: React.ReactNode;
}) {
  const videoHeight = "h-[42vh] sm:h-[50vh] lg:h-[60vh]";

  if (src) {
    return (
      <div
        className={`${card} ${videoHeight} w-full overflow-hidden`}
      >
        <video
          src={src}
          controls
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className={`${videoHeight} flex w-full flex-col overflow-hidden rounded-2xl border-[3px] border-white bg-[radial-gradient(circle_at_50%_40%,#122A7A,#050A26_75%)] shadow-[0_12px_32px_rgba(40,80,180,.16)]`}
    >
      {/* Video preview */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden">
        <svg
          viewBox={viewBox}
          preserveAspectRatio="xMidYMid meet"
          className="block h-full w-full"
          role="img"
          aria-label="Product preview"
        >
          {children}
        </svg>

        <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-black/45">
          <Play className="h-6 w-6 fill-white text-white" />
        </span>
      </div>

      {/* Video controls */}
      <div className="flex shrink-0 items-center gap-3 bg-[#050A26] px-4 py-3 text-xs text-white">
        <Play className="h-4 w-4 fill-white" />
        <span>0:00 / {time}</span>
        <span className="h-1 flex-1 rounded-full bg-white/60" />
        <Volume2 className="h-4 w-4" />
        <Captions className="h-4 w-4" />
        <Maximize className="h-4 w-4" />
      </div>
    </div>
  );
}


function Showcase({ id, icon: TagIcon, tag, title, accent, end, text, points, cta, flip, children }: {
  id: string; icon: LucideIcon; tag: string; title: string; accent: string; end: string; text: string;
  points: React.ReactNode[]; cta: string; flip?: boolean; children: React.ReactNode;
}) {
  return (
    <section id={id} className={screen}>
      <Fit>
      <div className="grid items-center gap-8 lg:grid-cols-12">
      <div className={`lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
        <span className={pill}><TagIcon className="h-4 w-4" />{tag}</span>
        <h2 className="mt-3 text-[28px] font-bold leading-[1.15] tracking-tight">
          {title} <span className="text-[var(--blue)]">{accent}</span> {end}
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed">{text}</p>
        <ul className="mt-3 space-y-2 text-[14px]">
          {points.map((p, i) => (
            <li key={i} className="flex items-center gap-3">
              <Check className="h-[18px] w-[18px] shrink-0 rounded-full bg-[var(--blue)] p-[3px] text-white" strokeWidth={4} />{p}
            </li>
          ))}
        </ul>
        <a href={`#${id}`} className={`${primary} mt-4 px-7 py-2.5 text-[15px]`}>{cta}<Play className="h-3.5 w-3.5 fill-white" /></a>
      </div>
      <div className="lg:col-span-7">{children}</div>
      </div>
      {/* <Dashes /> */}
      </Fit>
    </section>
  );
}

function AgentCard({ agent: [Icon, title, text], violet }: { agent: [LucideIcon, string, string]; violet?: boolean }) {
  return (
    <div className={`${card} flex items-center gap-4 px-5 py-2.5`}>
      <Icon className={`h-7 w-7 shrink-0 ${violet ? 'text-[var(--violet)]' : 'text-[var(--blue)]'}`} />
      <div>
        <h3 className="text-[14px] font-bold">{title}</h3>
        <p className="text-[12.5px] leading-snug">{text}</p>
      </div>
    </div>
  );
}

export default function AwfiLandingPage({ videos = {} }: { videos?: { funnel?: string; outreach?: string; journey?: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={theme} className="bg-[#fff] overflow-x-hidden text-[var(--ink)]">
      <section className={screen}>
        <HeroWaves />
      <header className="relative z-20 mx-auto flex w-full max-w-[1100px] items-center justify-between gap-4 py-3">
        <a href="#" className="flex items-center gap-2">
          <AudioLines className="h-9 w-9 text-[var(--blue)]" />
          <span className="text-2xl font-extrabold leading-none">AWFI<small className="block text-[10px] font-bold">AI WorksForce</small></span>
        </a>
        <nav className="hidden gap-7 text-[13px] font-bold lg:flex">
          {NAV.map((n) => (
            <a key={n} href="#" className="flex items-center gap-1">{n}{HAS_MENU.includes(n) && <ChevronDown className="h-3.5 w-3.5" />}</a>
          ))}
        </nav>
        <div className="flex gap-3 text-[13px]">
          <a href="#" className={`${btn} hidden border border-[var(--ink)] px-4 py-2 sm:inline-flex`}>Book a Demo</a>
          <a href="#" className={`${primary} px-4 py-2`}>Get Started<ArrowRight className="h-4 w-4" /></a>
          <button type="button" className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
        {open && (
          <nav className={`${card} absolute inset-x-0 top-full flex flex-col gap-3 p-4 font-bold lg:hidden`}>
            {NAV.map((n) => <a key={n} href="#" onClick={() => setOpen(false)}>{n}</a>)}
          </nav>
        )}
      </header>

      <Fit>
      <div className="text-center">
          <span className={pill}><Sparkles className="h-4 w-4" />AI Agents + CRM + Automation</span>
          <h1 className="mt-3 text-[clamp(2rem,4vw,2.9rem)] font-extrabold leading-[1.12] tracking-tight">
            The Complete AI Growth Platform<br />
            for <span className="text-brand-gradient relative inline-block">Lead to Customer<svg className="text-[var(--blue)] absolute -bottom-2 right-0 h-2 w-1/2" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true"><path d="M2 6Q50 0 98 5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg></span> Journey
          </h1>
          <p className="mx-auto mt-3 max-w-[600px] text-[16px] leading-relaxed">
            Find leads, qualify them, create scripts, talk with them, send follow-ups, and manage everything in a powerful CRM — with AI agents working together.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-4">
            <a href="#" className={`${primary} px-7 py-3`}>Book a Live Demo<ArrowRight className="h-4 w-4" /></a>
            <a href="#funnel" className={`${btn} border border-[var(--border-lavender)] bg-white px-7 py-3`}><Play className="h-5 w-5 rounded-full border-2 border-[var(--blue)] p-1 text-[var(--blue)]" />Watch How It Works</a>
          </div>
          <ul className="mx-auto mt-7 grid max-w-[1000px] grid-cols-2 gap-y-5 gap-x-2 text-left lg:grid-cols-4">
            {FEATURES.map(([Icon, title, text]) => (
              <li key={title} className="flex items-center gap-3 px-3 lg:border-l lg:border-[var(--border-lavender)] lg:[&:nth-child(4n+1)]:border-0">
                <Icon className="h-7 w-7 text-[var(--blue)]" />
                <div><h3 className="text-[15px] font-bold">{title}</h3><p className="text-[12.5px]">{text}</p></div>
              </li>
            ))}
          </ul>
          {/* <Dashes /> */}
      </div>
      </Fit>
      </section>

      <Showcase id="funnel" icon={Filter} tag="LEAD TO CUSTOMER" title="AI-Powered" accent="Lead Funnel" end="That Converts"
        text="Automate your entire lead journey — from finding leads to qualifying, nurturing, and turning them into customers with AI agents."
        points={['Generate high-intent leads automatically', <span key="q" className="flex flex-wrap items-center gap-2">Check and qualify each lead{[['Hot', '#FFD9D9'], ['Warm', '#FFEBB8'], ['Cold', '#D5E4FF']].map(([l, bg]) => <b key={l} style={{ background: bg }} className="rounded-full px-2 text-xs">{l}</b>)}</span>, 'Manage and nurture leads with AI', 'Move qualified leads toward conversion']}
        cta="Watch Lead Funnel in Action">
        <VideoCard src={videos.funnel} viewBox="452 394 517 232" time="2:48"><Funnel /></VideoCard>
      </Showcase>

      <Showcase flip id="outreach" icon={Send} tag="REACH AT SCALE" title="Omnichannel Outreach That Drives" accent="Engagement" end=""
        text="Connect with your leads wherever they are — with bulk WhatsApp, email, and AI calling from one platform."
        points={['Send bulk WhatsApp campaigns', 'Run personalized email campaigns', 'Make AI-powered calls at scale', 'Get real-time responses and updates']}
        cta="Watch Outreach in Action">
        <VideoCard src={videos.outreach} viewBox="60 724 520 204" time="2:32"><Outreach /></VideoCard>
      </Showcase>

      <Showcase id="journey" icon={Workflow} tag="BUILD • AUTOMATE • SCALE" title="Journey Engine for" accent="End-to-End Automation" end=""
        text="Design powerful, multi-channel workflows with our visual Journey Builder. Connect AI agents, set conditions, and automate the entire customer journey."
        points={['Drag & drop workflow builder', 'Add AI agents, conditions, and actions', 'Automate follow-ups and lead nurturing', 'Run personalized multi-channel journeys']}
        cta="Watch Journey Engine in Action">
        <VideoCard src={videos.journey} viewBox="450 992 516 222" time="3:10"><Journey /></VideoCard>
      </Showcase>

      <section className={screen}>
      <Fit>
      <div className="text-center">
        <span className={pill}><Sparkles className="h-4 w-4" />AI AGENTS ECOSYSTEM</span>
        <h2 className="mt-2 text-[clamp(1.5rem,2.6vw,1.85rem)] font-bold tracking-tight">
          A Team of <span className="text-[var(--blue)]">AI Agents</span> for Your Entire Sales &amp; Customer Journey
        </h2>
        <p className="text-[13.5px]">Specialized AI agents that work together inside your CRM to drive more leads, better conversations, and higher conversions.</p>

        <div className="mt-4 grid items-center gap-3 text-left lg:grid-cols-[1fr_300px_1fr] lg:gap-0">
          <div className="space-y-3">{AGENTS.slice(0, 3).map((a) => <AgentCard key={a[1]} agent={a} />)}</div>
          <svg viewBox="0 0 300 200" className="hidden w-full lg:block" aria-hidden="true">
            <Defs />
            <path d="M0 32C60 32 50 100 100 100H0M0 168C60 168 50 100 100 100M300 32C240 32 250 100 200 100H300M300 168C240 168 250 100 200 100" fill="none" stroke="#5B7CFA" strokeWidth="1.5" />
            <Orb cx={150} cy={100} r={72} />
          </svg>
          <div className="space-y-3">{AGENTS.slice(3).map((a) => <AgentCard key={a[1]} agent={a} violet />)}</div>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <a href="#" className={`${primary} px-7 py-2.5`}>Book a Live Demo<ArrowRight className="h-4 w-4" /></a>
          <a href="#funnel" className={`${btn} border border-[var(--border-lavender)] bg-white px-7 py-2.5`}><Play className="h-4 w-4 text-[var(--blue)]" />Watch How It Works</a>
        </div>
      </div>
      </Fit>
      </section>
    </div>
  );
}

