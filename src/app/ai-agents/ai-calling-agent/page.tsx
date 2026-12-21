'use client';

import React, { useEffect, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Bot,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock,
  Cloud,
  Code2,
  Copy,
  FileText,
  Globe,
  Headphones,
  Languages,
  Layers,
  Menu,
  Mic,
  Network,
  Pause,
  Phone,
  PhoneCall,
  PhoneIncoming,
  Play,
  Server,
  Share2,
  Target,
  TrendingUp,
  User,
  Volume2,
  VolumeX,
  Webhook,
  X,
} from 'lucide-react';

type EndpointId = 'outbound' | 'inbound' | 'status' | 'recording' | 'webhooks';
type DeploymentId = 'cloud' | 'on-premise' | 'hybrid';

interface EndpointItem {
  id: EndpointId;
  label: string;
  methodTitle: string;
  icon: React.ComponentType<{ className?: string }>;
  request: Record<string, unknown>;
  response: Record<string, unknown>;
}

const ENDPOINTS: EndpointItem[] = [
  {
    id: 'outbound',
    label: 'Make a Call (Outbound)',
    methodTitle: 'Request (POST)',
    icon: PhoneCall,
    request: {
      to: '+91XXXXXXXXXX',
      agent_id: 'awfi_voice_001',
      language: 'hinglish',
      campaign_id: 'realestate_leads',
      metadata: {
        name: 'Ravi Sharma',
        source: 'website_form',
      },
    },
    response: {
      success: true,
      call_id: 'call_78d3f2a9',
      status: 'initiated',
      estimated_duration: '03:00',
      message: 'Call initiated successfully',
    },
  },
  {
    id: 'inbound',
    label: 'Receive a Call (Inbound)',
    methodTitle: 'Request (POST)',
    icon: PhoneIncoming,
    request: {
      from: '+9198XXXXXXXX',
      did_number: '+912240001234',
      agent_id: 'awfi_voice_001',
      language: 'auto',
      greeting_mode: 'warm_intro',
    },
    response: {
      success: true,
      call_id: 'call_41a9c0e2',
      status: 'connected',
      routed_agent: 'awfi_voice_001',
      message: 'Inbound call routed to AI agent',
    },
  },
  {
    id: 'status',
    label: 'Get Call Status',
    methodTitle: 'Request (GET)',
    icon: Activity,
    request: {
      call_id: 'call_78d3f2a9',
      include_transcript: true,
      include_summary: true,
    },
    response: {
      success: true,
      call_id: 'call_78d3f2a9',
      status: 'completed',
      duration: '02:16',
      lead_status: 'qualified',
    },
  },
  {
    id: 'recording',
    label: 'Fetch Call Recording',
    methodTitle: 'Request (GET)',
    icon: FileText,
    request: {
      call_id: 'call_78d3f2a9',
      format: 'mp3',
      expires_in: 3600,
    },
    response: {
      success: true,
      call_id: 'call_78d3f2a9',
      format: 'mp3',
      duration: '02:16',
      url: 'https://cdn.awfi.ai/recordings/call_78d3f2a9.mp3',
    },
  },
  {
    id: 'webhooks',
    label: 'Webhooks (Real-time)',
    methodTitle: 'Request (POST)',
    icon: Webhook,
    request: {
      event: 'call.completed',
      webhook_url: 'https://api.yourcrm.com/awfi/hook',
      events: ['call.started', 'intent.detected', 'call.completed'],
      secret: 'whsec_awfi_live_92f1',
    },
    response: {
      success: true,
      webhook_id: 'wh_92f1b4c8',
      status: 'active',
      delivery_mode: 'real-time',
      message: 'Webhook endpoint verified',
    },
  },
];

const NAV_ITEMS = [
  { label: 'Product', hasDropdown: true, href: '#how-it-works' },
  { label: 'Solutions', hasDropdown: true, href: '#real-conversation' },
  { label: 'Industries', hasDropdown: true, href: '#deployment' },
  { label: 'Resources', hasDropdown: true, href: '#api-integration' },
  { label: 'Pricing', hasDropdown: false, href: '#cta' },
];

const STEPS = [
  {
    number: '1. Integrate',
    description: 'Connect via API, Webhook or your CRM.',
    icon: Layers,
  },
  {
    number: '2. Configure',
    description: 'Set your business flow, script and agent behavior.',
    icon: PhoneCall,
  },
  {
    number: '3. Go Live',
    description: 'Start handling real customer calls 24×7.',
    icon: Bot,
  },
  {
    number: '4. Get Results',
    description: 'Track calls, leads and conversions in real time.',
    icon: TrendingUp,
  },
];

const CONVERSATION_MESSAGES = [
  {
    sender: 'AI Agent',
    role: 'agent' as const,
    time: '00:00',
    text: 'Namaste! Main AWFI ka AI assistant bol raha hoon. Kya aap property me invest karne me interested hain?',
  },
  {
    sender: 'Customer',
    role: 'customer' as const,
    time: '00:07',
    text: 'Haan, mujhe 2 BHK ka option dekhna hai.',
  },
  {
    sender: 'AI Agent',
    role: 'agent' as const,
    time: '00:12',
    text: 'Bilkul! Main aapke liye kuch suitable options share kar deta hoon. Kya main aapka budget jaan sakta hoon?',
  },
];

const DEPLOYMENT_OPTIONS: {
  id: DeploymentId;
  title: string;
  tag?: string;
  description: string;
  icon: 'cloud' | 'server' | 'hybrid';
}[] = [
  {
    id: 'cloud',
    title: 'Cloud',
    tag: '(Recommended)',
    description: 'Go live quickly with our secure and scalable cloud infrastructure.',
    icon: 'cloud',
  },
  {
    id: 'on-premise',
    title: 'On-Premise',
    description: 'Deploy within your own infrastructure for full control.',
    icon: 'server',
  },
  {
    id: 'hybrid',
    title: 'Hybrid',
    description: 'Combine cloud flexibility with your on-premise systems.',
    icon: 'hybrid',
  },
];

const ORB_WAVE_BARS = [
  14, 24, 18, 36, 26, 48, 32, 60, 44, 72, 52, 76, 46, 62, 34, 50, 28, 40, 20, 28, 16,
];

const PLAYER_WAVE_BARS = [
  8, 14, 10, 22, 16, 26, 12, 20, 30, 18, 24, 14, 28, 22, 12, 18, 24, 16, 10, 20,
  14, 24, 18, 12, 22, 16, 26, 14, 18, 24, 12, 20, 16, 10, 22, 14, 18, 12, 16, 10,
  20, 14, 8, 14, 10,
];

const AUDIO_TOTAL_SECONDS = 45;

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function renderJsonHighlighted(data: Record<string, unknown>) {
  const lines = JSON.stringify(data, null, 2).split('\n');
  return lines.map((line, index) => {
    const keyValueMatch = line.match(/^(\s*)("[^"]+")(\s*:\s*)(.+)$/);
    if (!keyValueMatch) {
      return (
        <div key={index} className="whitespace-pre text-[#CBD5E1]">
          {line}
        </div>
      );
    }

    const [, indent, key, colon, rawValue] = keyValueMatch;
    const hasTrailingComma = rawValue.endsWith(',');
    const valueBody = hasTrailingComma ? rawValue.slice(0, -1) : rawValue;

    let valueColor = 'text-[#CBD5E1]';
    if (valueBody.startsWith('"')) {
      valueColor = 'text-[#86EFAC]';
    } else if (valueBody === 'true' || valueBody === 'false' || /^\d+$/.test(valueBody)) {
      valueColor = 'text-[#93C5FD]';
    }

    return (
      <div key={index} className="whitespace-pre">
        <span>{indent}</span>
        <span className="text-[#7DD3FC]">{key}</span>
        <span className="text-[#CBD5E1]">{colon}</span>
        <span className={valueColor}>{valueBody}</span>
        {hasTrailingComma && <span className="text-[#CBD5E1]">,</span>}
      </div>
    );
  });
}

function AwfiLogo({ compact = false }: { compact?: boolean }) {
  const barHeights = [8, 16, 26, 14, 30, 20, 10];
  return (
    <a href="#top" className="inline-flex items-center gap-2.5 shrink-0">
      <svg
        width={compact ? 28 : 34}
        height={compact ? 26 : 32}
        viewBox="0 0 34 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="awfiWaveLogo" x1="0" y1="0" x2="34" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0057FF" />
            <stop offset="100%" stopColor="#0095FF" />
          </linearGradient>
        </defs>
        {barHeights.map((h, i) => (
          <rect
            key={i}
            x={i * 5}
            y={(32 - h) / 2}
            width="2.6"
            height={h}
            rx="1.3"
            fill="url(#awfiWaveLogo)"
          />
        ))}
      </svg>
      <div className="flex flex-col leading-none">
        <span className="text-[19px] font-bold tracking-[-0.03em] text-[#0B1220]">
          AWFI
        </span>
        <span className="mt-0.5 text-[9.5px] font-medium tracking-[0.01em] text-[#475569]">
          AI WorkForce
        </span>
      </div>
    </a>
  );
}

function MiniWaveIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width="16"
      height="14"
      viewBox="0 0 16 14"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="0.5" y="5" width="1.8" height="4" rx="0.9" fill="#0066FF" />
      <rect x="3.5" y="2.5" width="1.8" height="9" rx="0.9" fill="#0066FF" />
      <rect x="6.5" y="0.5" width="1.8" height="13" rx="0.9" fill="#0066FF" />
      <rect x="9.5" y="3" width="1.8" height="8" rx="0.9" fill="#0066FF" />
      <rect x="12.5" y="5" width="1.8" height="4" rx="0.9" fill="#0066FF" />
    </svg>
  );
}

export default function AwfiCallingAgentPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [activeEndpointId, setActiveEndpointId] = useState<EndpointId>('outbound');
  const [copiedResponse, setCopiedResponse] = useState(false);
  const [isCallPlaying, setIsCallPlaying] = useState(false);
  const [activeMessageIdx, setActiveMessageIdx] = useState<number | null>(null);
  const [selectedDeployment, setSelectedDeployment] = useState<DeploymentId>('cloud');
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoName, setDemoName] = useState('');
  const [demoEmail, setDemoEmail] = useState('');
  const [demoPhone, setDemoPhone] = useState('');
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  const activeEndpoint = ENDPOINTS.find((item) => item.id === activeEndpointId) ?? ENDPOINTS[0];

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setAudioProgress((prev) => {
        if (prev >= AUDIO_TOTAL_SECONDS) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    if (!isCallPlaying) return;
    let current = 0;
    setActiveMessageIdx(0);
    const interval = window.setInterval(() => {
      current += 1;
      if (current >= CONVERSATION_MESSAGES.length) {
        setIsCallPlaying(false);
        setActiveMessageIdx(null);
        window.clearInterval(interval);
      } else {
        setActiveMessageIdx(current);
      }
    }, 2100);
    return () => window.clearInterval(interval);
  }, [isCallPlaying]);

  const handleToggleAudio = () => {
    if (audioProgress >= AUDIO_TOTAL_SECONDS) {
      setAudioProgress(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleSeek = (barIndex: number) => {
    const ratio = (barIndex + 1) / PLAYER_WAVE_BARS.length;
    setAudioProgress(Math.round(ratio * AUDIO_TOTAL_SECONDS));
  };

  const handleCopyResponse = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(activeEndpoint.response, null, 2));
      setCopiedResponse(true);
      window.setTimeout(() => setCopiedResponse(false), 1800);
    } catch {
      setCopiedResponse(false);
    }
  };

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoEmail.trim() || !demoName.trim()) return;
    setDemoSubmitted(true);
  };

  const playedBarCount =
    audioProgress === 0
      ? 15
      : Math.max(1, Math.round((audioProgress / AUDIO_TOTAL_SECONDS) * PLAYER_WAVE_BARS.length));

  return (
 <div
  id="top"
  className="min-h-screen w-full overflow-x-clip bg-white text-[#0B1220] antialiased selection:bg-[#0057FF]/15 selection:text-[#0048D6]"
>
      <style>{`
        @keyframes awfiPulseBar {
          0%, 100% { transform: scaleY(0.55); opacity: 0.78; }
          50% { transform: scaleY(1.08); opacity: 1; }
        }
        .awfi-wave-playing {
          transform-origin: center;
          animation: awfiPulseBar 0.9s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .awfi-wave-playing {
            animation: none;
          }
        }
      `}</style>

    

      <main>
        {/* ==================== HERO SECTION ==================== */}
 <section className="relative overflow-hidden bg-[linear-gradient(180deg,#FAFCFF_0%,#F3F8FF_55%,#FAFCFF_100%)] pt-6 pb-6 [--u:1px] lg:flex lg:h-screen lg:min-h-[540px] lg:flex-col lg:justify-center lg:py-0 lg:[--u:min(1px,calc(100vh/720))]">
          <div className="relative z-10 mx-auto max-w-[1272px] px-4 text-center sm:px-6 lg:px-8">
            <div className="inline-flex h-[calc(38*var(--u))] items-center gap-2.5 rounded-full bg-[#DCEBFF] px-5">
              <Phone className="h-[18px] w-[18px] text-[#0057FF]" strokeWidth={2.4} />
              <span className="text-[16px] font-semibold tracking-[-0.01em] text-[#0B1220]">
                AI Calling Agent
              </span>
            </div>

            <h1 className="mx-auto mt-6 max-w-[900px]  text-[clamp(1.9rem,3.5vw,3.35rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#060E2B] ">
              <span className="sm:block">A Human-Like AI Voice Agent</span>{' '}
              <span className="sm:block">
                for{' '}
                <span className="text-[#0057FF] sm:relative sm:inline-block">
                  Real Business Conversations
                  <svg
                    className="pointer-events-none absolute -bottom-2 right-0 hidden sm:block h-[11px] w-[17%] min-w-[70px]"
                    viewBox="0 0 100 12"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M3 4C38 2 72 4 97 10" stroke="#0057FF" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-[780px] lg:mt-[calc(16*var(--u))] text-[15px] leading-[1.5] text-[#1E293B] sm:text-[20px] lg:text-[length:calc(20*var(--u))]">
              Automate calls, qualify leads, book appointments, and support customers
              <br className="hidden sm:block" /> — in{' '}
              <strong className="font-bold text-[#060E2B]">Hindi, English</strong> and Hinglish, 24×7.
            </p>
          </div>

          <div className="relative mt-4 w-full lg:mt-[calc(16*var(--u))]">
            {/* Flowing ribbons behind the orb */}
            <svg
              className="pointer-events-none absolute inset-x-0 top-1/2 h-[calc(340*var(--u))] w-full -translate-y-1/2"
              viewBox="0 0 1440 340"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="ribbonL" x1="0" y1="0" x2="720" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.2" />
                  <stop offset="65%" stopColor="#3B9BFF" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.5" />
                </linearGradient>
                <linearGradient id="ribbonR" x1="720" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#A855F7" stopOpacity="0.45" />
                  <stop offset="35%" stopColor="#3B9BFF" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.2" />
                </linearGradient>
              </defs>

              <path d="M0 80 C170 70 290 210 460 215 C580 218 640 165 720 160 L720 185 C620 200 560 270 420 255 C260 235 160 130 0 150 Z" fill="url(#ribbonL)" />
              <path d="M0 240 C160 260 290 120 450 115 C570 112 640 165 720 170 L720 190 C610 180 540 150 440 165 C290 190 180 305 0 290 Z" fill="url(#ribbonL)" />
              <path d="M720 160 C820 150 880 90 1010 100 C1170 115 1270 230 1440 150 L1440 215 C1270 290 1150 160 1010 150 C890 142 830 195 720 185 Z" fill="url(#ribbonR)" />
              <path d="M720 170 C830 180 900 260 1040 245 C1180 230 1290 90 1440 100 L1440 140 C1300 140 1190 280 1040 285 C890 290 820 200 720 190 Z" fill="url(#ribbonR)" />

              {Array.from({ length: 9 }, (_, i) => i * 7).map((o) => (
                <g key={o} strokeWidth="0.8" strokeOpacity="0.32">
                  <path d={`M-20 ${75 + o} C200 ${50 + o * 1.4} 320 ${290 - o} 500 ${220 - o * 0.8} S660 ${150 + o * 0.5} 720 ${172}`} stroke="#3B82F6" />
                  <path d={`M-20 ${290 - o} C190 ${320 - o * 1.3} 310 ${70 + o} 490 ${125 + o * 0.6} S660 ${185 - o * 0.3} 720 ${172}`} stroke="#60A5FA" />
                  <path d={`M720 172 C830 ${190 - o} 920 ${60 + o * 1.2} 1070 ${110 + o} S1300 ${250 - o} 1460 ${120 + o}`} stroke="#6D8BFA" />
                  <path d={`M720 172 C840 ${150 + o} 910 ${290 - o} 1070 ${240 - o * 0.6} S1300 ${70 + o} 1460 ${90 + o * 1.5}`} stroke="#3B9BFF" />
                </g>
              ))}
            </svg>

            <div className="relative z-10 mx-auto max-w-[1272px] px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
                <div className="order-2 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:gap-[calc(69*var(--u))]">
                  <div className="flex min-h-[calc(78*var(--u))] items-center gap-5 rounded-[28px] border border-white bg-white/85 px-7 py-3 shadow-[0_14px_36px_rgba(37,99,235,0.11)] backdrop-blur-md lg:w-full lg:max-w-[278px]">
                    <Headphones className="h-9 w-9 shrink-0 text-[#0057FF]" strokeWidth={2} />
                    <p className="text-left text-[15.5px] font-bold leading-snug text-[#060E2B]">
                      Handle Inbound &amp;
                      <br />
                      Outbound Calls
                    </p>
                  </div>

                  <div className="flex min-h-[calc(78*var(--u))] items-center gap-5 rounded-[28px] border border-white bg-white/85 px-7 py-3 shadow-[0_14px_36px_rgba(37,99,235,0.11)] backdrop-blur-md lg:w-full lg:max-w-[297px]">
                    <Languages className="h-9 w-9 shrink-0 text-[#0057FF]" strokeWidth={2} />
                    <div className="text-left">
                      <p className="text-[15.5px] font-bold leading-snug text-[#060E2B]">Multilingual</p>
                      <p className="text-[14px] font-medium leading-snug text-[#1E293B]">
                        (Hindi, English, Hinglish)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="order-1 flex items-center justify-center py-3 lg:order-2 lg:py-0">
                  <button
                    type="button"
                    onClick={handleToggleAudio}
                    aria-label={isPlaying ? 'Pause AI voice preview' : 'Play AI voice preview'}
                    className="group relative flex h-[230px] w-[230px] cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0057FF]/40 lg:h-[calc(268*var(--u))] lg:w-[calc(268*var(--u))]"
                  >
                    {/* soft halo */}
                    <span
                      aria-hidden="true"
                      className="absolute -inset-7 rounded-full blur-2xl"
                      style={{
                        background:
                          'radial-gradient(circle at 30% 55%, rgba(34,211,238,0.6) 0%, rgba(0,87,255,0.35) 50%, rgba(168,85,247,0.4) 68%, rgba(255,255,255,0) 76%)',
                      }}
                    />
                    <span aria-hidden="true" className="absolute -inset-3 rounded-full border border-[#60A5FA]/30" />
                    {isPlaying && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border-2 border-[#38BDF8]/50 motion-safe:animate-ping [animation-duration:1.8s]"
                      />
                    )}
                    {/* gradient ring */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full shadow-[0_0_34px_rgba(56,189,248,0.6),0_0_44px_rgba(147,51,234,0.35)]"
                      style={{
                        background:
                          'linear-gradient(100deg, #22D3EE 0%, #3B82F6 30%, #93C5FD 50%, #6366F1 70%, #C026D3 100%)',
                      }}
                    />

                    <span
                      aria-hidden="true"
                      className="relative flex h-[calc(100%-8px)] w-[calc(100%-8px)] flex-col items-center justify-center overflow-hidden rounded-full transition-transform duration-200 group-hover:scale-[1.015]"
                      style={{
                        background: 'radial-gradient(circle at 50% 42%, #0B4FD8 0%, #0A2F9C 45%, #071552 100%)',
                        boxShadow:
                          'inset 18px 0 34px rgba(34,211,238,0.65), inset -18px 0 34px rgba(168,85,247,0.65), inset 0 -14px 30px rgba(59,130,246,0.5)',
                      }}
                    >
                      <Mic className="mt-[3%] h-[20%] w-[20%] text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.65)]" strokeWidth={2.2} />
                      <span className="mt-[3%] flex h-[28%] items-center gap-[3.5px]">
                        {ORB_WAVE_BARS.map((height, idx) => (
                          <span
                            key={idx}
                            className={`w-[3px] rounded-full bg-white shadow-[0_0_8px_rgba(147,197,253,0.9)] ${
                              isPlaying ? 'awfi-wave-playing' : ''
                            }`}
                            style={{
                              height: `${Math.max(6, Math.round((height / Math.max(...ORB_WAVE_BARS)) * 100))}%`,
                              animationDelay: `${idx * 0.055}s`,
                              opacity: idx < 3 || idx > ORB_WAVE_BARS.length - 4 ? 0.6 : 1,
                            }}
                          />
                        ))}
                      </span>
                    </span>
                  </button>
                </div>

                <div className="order-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-[calc(69*var(--u))]">
                  <div className="flex min-h-[calc(78*var(--u))] items-center gap-5 rounded-[28px] border border-white bg-white/85 px-7 py-3 shadow-[0_14px_36px_rgba(37,99,235,0.11)] backdrop-blur-md lg:ml-auto lg:w-full lg:max-w-[278px]">
                    <CalendarDays className="h-9 w-9 shrink-0 text-[#0057FF]" strokeWidth={2} />
                    <p className="text-left text-[15.5px] font-bold leading-snug text-[#060E2B]">
                      Book Appointments
                      <br />
                      Automatically
                    </p>
                  </div>

                  <div className="flex min-h-[calc(78*var(--u))] items-center gap-5 rounded-[28px] border border-white bg-white/85 px-7 py-3 shadow-[0_14px_36px_rgba(37,99,235,0.11)] backdrop-blur-md lg:ml-auto lg:mr-4 lg:w-full lg:max-w-[264px]">
                    <Target className="h-9 w-9 shrink-0 text-[#0057FF]" strokeWidth={2} />
                    <p className="text-left text-[15.5px] font-bold leading-snug text-[#060E2B]">
                      Qualify Leads
                      <br />
                      &amp; Capture Details
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 mx-auto mt-3 w-full max-w-[615px] px-4 lg:mt-[calc(2*var(--u))]">
            <div className="flex h-[calc(70*var(--u))] items-center gap-3 rounded-full border border-[#D4E4FC] bg-white/90 px-4 shadow-[0_12px_34px_rgba(37,99,235,0.13)] backdrop-blur-md sm:gap-5 sm:px-6">
              <button
                type="button"
                onClick={handleToggleAudio}
                aria-label={isPlaying ? 'Pause sample audio' : 'Play sample audio'}
                className="flex h-[calc(52*var(--u))] w-[calc(52*var(--u))] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[linear-gradient(135deg,#0057FF_0%,#0636B8_100%)] text-white shadow-[0_4px_14px_rgba(0,87,255,0.35)] transition-transform hover:scale-[1.03]"
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5 fill-white" />
                ) : (
                  <Play className="h-5 w-5 translate-x-[1px] fill-white" />
                )}
              </button>

              <div
                className="flex h-9 min-w-0 flex-1 items-center justify-between overflow-hidden"
                role="slider"
                aria-label="Audio sample timeline"
                aria-valuemin={0}
                aria-valuemax={AUDIO_TOTAL_SECONDS}
                aria-valuenow={audioProgress}
                tabIndex={0}
              >
                {PLAYER_WAVE_BARS.map((height, idx) => {
                  const isActive = idx < playedBarCount;
                  /* Before playback, the first 40% is tinted blue, as in the mockup. */
                  const isPreview = audioProgress === 0 && idx < PLAYER_WAVE_BARS.length * 0.4;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSeek(idx)}
                      aria-label={`Seek to ${Math.round(((idx + 1) / PLAYER_WAVE_BARS.length) * AUDIO_TOTAL_SECONDS)} seconds`}
                      className={`${idx % 2 ? 'hidden sm:block' : ''} w-[2.5px] min-w-0 cursor-pointer rounded-full transition-colors ${
                        isActive || isPreview ? 'bg-[#0057FF]' : 'bg-[#B8C7E6]'
                      } ${isPlaying && isActive ? 'awfi-wave-playing' : ''}`}
                      style={{
                        height: `${Math.max(3, Math.round((height / Math.max(...PLAYER_WAVE_BARS)) * 24))}px`,
                        animationDelay: `${idx * 0.03}s`,
                      }}
                    />
                  );
                })}
              </div>

              <span className="shrink-0 whitespace-nowrap text-[14px] font-medium tabular-nums text-[#0F172A] sm:text-[15px]">
                {formatTime(audioProgress)} / 0:45
              </span>

              <button
                type="button"
                onClick={() => setIsMuted((prev) => !prev)}
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#060E2B] transition-colors hover:bg-[#EFF6FF]"
              >
                {isMuted ? (
                  <VolumeX className="h-6 w-6 text-[#64748B]" />
                ) : (
                  <Volume2 className="h-6 w-6 fill-[#060E2B]" />
                )}
              </button>
            </div>

            <div className="mt-6 flex flex-wrap lg:mt-[calc(24*var(--u))] items-center justify-center gap-5">
              <button
                type="button"
                onClick={() => {
                  setDemoSubmitted(false);
                  setDemoModalOpen(true);
                }}
                className="inline-flex h-[calc(56*var(--u))] w-[262px] cursor-pointer items-center justify-center gap-3 whitespace-nowrap rounded-[14px] bg-[linear-gradient(135deg,#0066FF_0%,#0047E0_100%)] text-[16px] font-semibold text-white shadow-[0_10px_24px_rgba(0,87,255,0.3)] transition-opacity hover:opacity-95"
              >
                <span>Book a Live Demo</span>
                <ArrowRight className="h-5 w-5" strokeWidth={2.2} />
              </button>

              <a
                href="#how-it-works"
                className="inline-flex h-[calc(56*var(--u))] w-[260px] items-center justify-center gap-3.5 whitespace-nowrap rounded-[14px] border border-[#8FB4F5] bg-white text-[16px] font-semibold text-[#060E2B] shadow-[0_4px_14px_rgba(37,99,235,0.07)] transition-colors hover:bg-[#F5F9FF]"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#BBD3FB] bg-[#F0F6FF] text-[#0057FF]">
                  <Play className="h-3.5 w-3.5 translate-x-[1px] fill-[#0057FF]" />
                </span>
                <span>See How It Works</span>
              </a>
            </div>
          </div>
        </section>
        {/* ==================== HOW IT WORKS ==================== */}
        <section id="how-it-works" className="mx-auto max-w-[1200px] px-4 py-4 sm:px-6 lg:px-8 ">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#E3EEFF] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#0057FF]">
                HOW IT WORKS
              </span>
              <h2 className="mt-2.5 text-[clamp(1.6rem,3vw,2.15rem)] font-bold leading-tight tracking-[-0.025em] text-[#0B1220]">
                From Call to Conversion in 4 Simple Steps
              </h2>
            </div>
            <p className="max-w-[260px] text-[14px] leading-snug text-[#334155] md:text-right">
              Set up, integrate, and go live in just a few steps.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 items-center gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:gap-3">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <React.Fragment key={step.number}>
                  <div className="flex h-full items-start gap-3.5 rounded-[16px] border border-[#DCE8FA] bg-gradient-to-br from-[#F0F6FF]/20 to-[#E3EEFF]/10 p-5 shadow-[0_6px_22px_rgba(15,76,175,0.05)] backdrop-blur-sm">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#DCE8FA] bg-[#F0F6FF] text-[#0057FF]">
                      <Icon className="h-6 w-6" strokeWidth={1.9} />
                    </span>
                    <div>
                      <h3 className="text-[15.5px] font-bold tracking-[-0.01em] text-[#0B1220]">
                        {step.number}
                      </h3>
                      <p className="mt-1 text-[12.5px] leading-[1.45] text-[#475569]">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {idx < STEPS.length - 1 && (
                    <div className="hidden justify-center text-[#3B82F6] lg:flex" aria-hidden="true">
                      <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </section>

        {/* ==================== API INTEGRATION ==================== */}
        <section
          id="api-integration"
          className=" bg-blue-100/20"
        >
          <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#E3EEFF] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#0057FF]">
                API INTEGRATION
              </span>
              <h2 className="mt-2.5 text-[clamp(1.6rem,3vw,2.15rem)] font-bold leading-tight tracking-[-0.025em] text-[#0B1220]">
                Integrate with Your Systems Easily
              </h2>
            </div>
            <p className="max-w-[300px] text-[14px] leading-snug text-[#334155] md:text-right">
              A developer-friendly API to deploy, manage and scale your AI voice agent.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-[265px_minmax(0,1fr)_minmax(0,1fr)]">
            <div className="rounded-[16px] border border-[#DCE8FA] bg-white/90 p-2.5 shadow-[0_8px_28px_rgba(15,76,175,0.06)]">
              <div className="flex flex-col gap-1" role="tablist" aria-label="API endpoints">
                {ENDPOINTS.map((endpoint) => {
                  const Icon = endpoint.icon;
                  const active = endpoint.id === activeEndpointId;
                  return (
                    <button
                      key={endpoint.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setActiveEndpointId(endpoint.id);
                        setCopiedResponse(false);
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-[10px] px-3.5 py-2.5 text-left text-[13.5px] transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#E5F0FF] font-semibold text-[#0057FF]'
                          : 'font-medium text-[#1E293B] hover:bg-[#F4F8FF]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${active ? 'text-[#0057FF]' : 'text-[#334155]'}`}
                        />
                        <span className="truncate">{endpoint.label}</span>
                      </span>
                      {active && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#0057FF]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col overflow-hidden rounded-[16px] border border-[#1E324D] bg-[#0D1A2D] text-white shadow-[0_12px_30px_rgba(11,18,32,0.16)]">
              <div className="flex items-center gap-2 border-b border-white/10 bg-[#14233A] px-4 py-3">
                <Code2 className="h-4 w-4 text-[#60A5FA]" strokeWidth={2.2} />
                <span className="text-[13px] font-semibold text-white">
                  {activeEndpoint.methodTitle}
                </span>
              </div>
              <div className="flex-1 overflow-x-auto px-5 py-4 font-mono text-[12.5px] leading-[1.65]">
                {renderJsonHighlighted(activeEndpoint.request)}
              </div>
            </div>

            <div className="flex flex-col overflow-hidden rounded-[16px] border border-[#1E324D] bg-[#0D1A2D] text-white shadow-[0_12px_30px_rgba(11,18,32,0.16)]">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#14233A] px-4 py-2.5">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 fill-[#22C55E] text-[#0D1A2D]" />
                  <span className="text-[13px] font-semibold text-white">Response</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopyResponse}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-[11.5px] font-medium text-white transition-colors hover:bg-white/20 cursor-pointer"
                >
                  {copiedResponse ? (
                    <Check className="h-3.5 w-3.5 text-[#86EFAC]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedResponse ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <div className="flex-1 overflow-x-auto px-5 py-4 font-mono text-[12.5px] leading-[1.65]">
                {renderJsonHighlighted(activeEndpoint.response)}
              </div>
            </div>
          </div>
          </div>
        </section>

        {/* ==================== REAL CONVERSATION ==================== */}
        <section
          id="real-conversation"
          className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12"
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <span className="inline-block rounded-full bg-[#E3EEFF] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#0057FF]">
                REAL CONVERSATION
              </span>
              <h2 className="mt-2.5 text-[clamp(1.65rem,2.7vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1220]">
                Listen to a Real
                <br />
                AI Call in Action
              </h2>
              <p className="mt-3 text-[13.5px] leading-[1.6] text-[#334155]">
                See how the AI agent talks, understands customer intent, and takes the right action
                — just like a human.
              </p>
              <button
                type="button"
                onClick={() => setIsCallPlaying((prev) => !prev)}
                className="mt-5 inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-[#8EB9FA] bg-white px-4 py-2 text-[13.5px] font-semibold text-[#0B1220] shadow-[0_6px_18px_rgba(0,87,255,0.08)] transition-colors hover:bg-[#F3F8FF] cursor-pointer"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#E5F0FF] text-[#0057FF]">
                  {isCallPlaying ? (
                    <Pause className="h-3.5 w-3.5 fill-[#0057FF]" />
                  ) : (
                    <Play className="h-3.5 w-3.5 translate-x-[0.5px] fill-[#0057FF]" />
                  )}
                </span>
                <span>{isCallPlaying ? 'Playing Call (02:16)' : 'Play Full Call (02:16)'}</span>
              </button>
            </div>

            <div className="rounded-[18px] border border-[#DCE8FA] bg-white/95 p-5 shadow-[0_10px_30px_rgba(15,76,175,0.06)] lg:col-span-5">
              <div className="space-y-4">
                {CONVERSATION_MESSAGES.map((msg, idx) => {
                  const isHighlighted = activeMessageIdx === idx;
                  return (
                    <div
                      key={idx}
                      className={`rounded-xl p-2.5 transition-colors ${
                        isHighlighted ? 'bg-[#EFF6FF] ring-1 ring-[#BFDBFE]' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                            msg.role === 'agent'
                              ? 'bg-[#E5F0FF] text-[#0057FF]'
                              : 'bg-[#EEF2F7] text-[#334155]'
                          }`}
                        >
                          {msg.role === 'agent' ? (
                            <Bot className="h-5 w-5" strokeWidth={2} />
                          ) : (
                            <User className="h-5 w-5" strokeWidth={2} />
                          )}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#0B1220]">
                              <span>{msg.sender}</span>
                              {msg.role === 'agent' && <MiniWaveIcon />}
                            </span>
                            <span className="font-mono text-[11.5px] tabular-nums text-[#64748B]">
                              {msg.time}
                            </span>
                          </div>
                          <p
                            className={`mt-1.5 rounded-[10px] px-3 py-2 text-[12.5px] leading-[1.5] ${
                              msg.role === 'agent'
                                ? 'bg-[#EEF5FF] text-[#1E293B]'
                                : 'bg-[#F8FAFC] text-[#1E293B]'
                            }`}
                          >
                            {msg.text}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-[18px] border border-[#DCE8FA] bg-white/95 p-5 shadow-[0_10px_30px_rgba(15,76,175,0.06)] lg:col-span-4">
              <div className="mb-4 flex items-center gap-2 border-b border-[#E8EFFA] pb-3">
                <ClipboardList className="h-5 w-5 text-[#0057FF]" strokeWidth={2} />
                <h3 className="text-[15.5px] font-bold text-[#0B1220]">Call Summary</h3>
              </div>

              <div className="divide-y divide-[#EEF3FB] text-[13px]">
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <span className="inline-flex items-center gap-2 text-[#475569]">
                    <Clock className="h-4 w-4 text-[#334155]" strokeWidth={1.8} />
                    <span>Call Duration</span>
                  </span>
                  <span className="font-mono font-semibold tabular-nums text-[#0B1220]">02:16</span>
                </div>

                <div className="flex items-center justify-between gap-3 py-2.5">
                  <span className="inline-flex items-center gap-2 text-[#475569]">
                    <Globe className="h-4 w-4 text-[#334155]" strokeWidth={1.8} />
                    <span>Language</span>
                  </span>
                  <span className="font-semibold text-[#0B1220]">Hinglish</span>
                </div>

                <div className="flex items-center justify-between gap-3 py-2.5">
                  <span className="inline-flex items-center gap-2 text-[#475569]">
                    <Activity className="h-4 w-4 text-[#334155]" strokeWidth={1.8} />
                    <span>Intent Detected</span>
                  </span>
                  <span className="rounded-md bg-[#E5F0FF] px-2.5 py-0.5 text-[12px] font-semibold text-[#0057FF]">
                    Property Inquiry
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 py-2.5">
                  <span className="inline-flex items-center gap-2 text-[#475569]">
                    <FileText className="h-4 w-4 text-[#334155]" strokeWidth={1.8} />
                    <span>Lead Status</span>
                  </span>
                  <span className="rounded-md bg-[#DCFCE7] px-2.5 py-0.5 text-[12px] font-semibold text-[#15803D]">
                    Qualified
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2.5">
                  <span className="inline-flex items-center gap-2 text-[#475569]">
                    <Share2 className="h-4 w-4 text-[#334155]" strokeWidth={1.8} />
                    <span>Action Taken</span>
                  </span>
                  <span className="text-right font-semibold text-[#0B1220]">
                    Send Property Options
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== FLEXIBLE DEPLOYMENT ==================== */}
        <section
          id="deployment"
          className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12"
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <span className="inline-block rounded-full bg-[#E3EEFF] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#0057FF]">
                FLEXIBLE DEPLOYMENT
              </span>
              <h2 className="mt-2.5 text-[clamp(1.65rem,2.6vw,2.05rem)] font-bold leading-[1.14] tracking-[-0.025em] text-[#0B1220]">
                Deploy Your AI Agent
                <br />
                Your Way
              </h2>
              <p className="mt-2.5 text-[13.5px] leading-[1.55] text-[#334155]">
                Choose the deployment model that fits your business and compliance needs.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-9">
              {DEPLOYMENT_OPTIONS.map((option) => {
                const selected = option.id === selectedDeployment;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedDeployment(option.id)}
                    aria-pressed={selected}
                    className={`relative flex flex-col rounded-[16px] border p-5 text-left transition-all cursor-pointer ${
                      selected
                        ? 'border-[#3B82F6] bg-[#F5F9FF] shadow-[0_8px_24px_rgba(0,87,255,0.12)] ring-1 ring-[#3B82F6]/30'
                        : 'border-[#DCE8FA] bg-white/90 shadow-[0_6px_18px_rgba(15,76,175,0.04)] hover:border-[#93C5FD]'
                    }`}
                  >
                    {selected && (
                      <span
                        aria-hidden="true"
                        className="absolute -right-2 -top-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0057FF] text-white shadow-sm"
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={2.8} />
                      </span>
                    )}

                    <div className="mb-3">
                      {option.icon === 'cloud' && (
                        <Cloud
                          className={`h-7 w-7 ${selected ? 'text-[#0057FF]' : 'text-[#334155]'}`}
                          strokeWidth={1.8}
                        />
                      )}
                      {option.icon === 'server' && (
                        <Server
                          className={`h-7 w-7 ${selected ? 'text-[#0057FF]' : 'text-[#1E293B]'}`}
                          strokeWidth={1.8}
                        />
                      )}
                      {option.icon === 'hybrid' && (
                        <Network
                          className={`h-7 w-7 ${selected ? 'text-[#0057FF]' : 'text-[#1E293B]'}`}
                          strokeWidth={1.8}
                        />
                      )}
                    </div>

                    <p className="text-[15px] font-bold text-[#0B1220]">
                      {option.title}{' '}
                      {option.tag && (
                        <span className="font-semibold text-[#0057FF]">{option.tag}</span>
                      )}
                    </p>
                    <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[#475569]">
                      {option.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==================== BOTTOM DARK NAVY CTA BANNER ==================== */}
        <section id="cta" className="mx-auto max-w-[1200px] px-4 pb-12 pt-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[22px] bg-[linear-gradient(105deg,#020B1F_0%,#051A42_48%,#020C22_100%)] px-6 py-8 text-white shadow-[0_20px_50px_rgba(2,11,31,0.28)] sm:px-10 sm:py-10">
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
              viewBox="0 0 1200 180"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 155 C260 65 540 190 880 90 C1020 50 1120 120 1200 95"
                stroke="#1D4ED8"
                strokeWidth="1.5"
              />
              <path
                d="M0 175 C280 85 560 205 910 110 C1040 75 1130 140 1200 118"
                stroke="#0EA5E9"
                strokeWidth="1.2"
              />
              <ellipse cx="640" cy="180" rx="460" ry="70" fill="#0057FF" fillOpacity="0.22" />
            </svg>

            <div className="relative z-10 flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
              <h2 className="text-[clamp(1.65rem,2.8vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white">
                Ready to Deploy
                <br />
                Your AI Calling Agent?
              </h2>

              <div className="hidden h-16 w-px bg-white/15 lg:block" aria-hidden="true" />

              <ul className="space-y-2.5 text-[14px] font-medium text-[#E2E8F0]">
                {[
                  'Quick setup (days, not weeks)',
                  'Scalable and cost-effective',
                  'Custom use case & training',
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 fill-[#0066FF] text-white" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => {
                  setDemoSubmitted(false);
                  setDemoModalOpen(true);
                }}
                className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[12px] bg-white px-6 py-3.5 text-[14px] font-bold text-[#0B1220] shadow-[0_8px_24px_rgba(0,0,0,0.22)] transition-transform hover:scale-[1.02] cursor-pointer"
              >
                <span>Book a Free Demo</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.3} />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* ==================== INTERACTIVE DEMO MODAL ==================== */}
      {demoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1220]/55 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="awfi-demo-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#DCE8FA] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 id="awfi-demo-title" className="text-lg font-bold text-[#0B1220]">
                  Book a Free Demo
                </h3>
                <p className="mt-1 text-sm text-[#475569]">
                  Hear AWFI handle your real business call flow in Hindi, English, or Hinglish.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDemoModalOpen(false)}
                aria-label="Close modal"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0B1220] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {demoSubmitted ? (
              <div className="mt-6 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-4">
                <p className="flex items-center gap-2 text-sm font-semibold text-[#15803D]">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Demo request received!</span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#166534]">
                  We will reach out to {demoName} ({demoEmail}) to schedule your live AI call walkthrough.
                </p>
                <button
                  type="button"
                  onClick={() => setDemoModalOpen(false)}
                  className="mt-4 w-full rounded-lg bg-[#0057FF] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleDemoSubmit} className="mt-5 space-y-3.5">
                <div>
                  <label htmlFor="demo-name" className="mb-1 block text-xs font-semibold text-[#334155]">
                    Full Name
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    required
                    value={demoName}
                    onChange={(e) => setDemoName(e.target.value)}
                    placeholder="Ravi Sharma"
                    className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2 text-sm text-[#0B1220] focus:border-[#0057FF] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="demo-email" className="mb-1 block text-xs font-semibold text-[#334155]">
                    Work Email
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    required
                    value={demoEmail}
                    onChange={(e) => setDemoEmail(e.target.value)}
                    placeholder="ravi@company.com"
                    className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2 text-sm text-[#0B1220] focus:border-[#0057FF] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="demo-phone" className="mb-1 block text-xs font-semibold text-[#334155]">
                    Phone Number
                  </label>
                  <input
                    id="demo-phone"
                    type="tel"
                    value={demoPhone}
                    onChange={(e) => setDemoPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2 text-sm text-[#0B1220] focus:border-[#0057FF] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0057FF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0048D6] cursor-pointer"
                >
                  <span>Schedule Live Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}











// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useState } from "react";
// import {
//   ArrowRight,
//   AudioLines,
//   BarChart3,
//   BriefcaseBusiness,
//   Building2,
//   CalendarCheck2,
//   Clock,
//   Database,
//   Globe,
//   GraduationCap,
//   HeartPulse,
//   Languages,
//   Mic,
//   Pause,
//   Phone,
//   PhoneCall,
//   PhoneOutgoing,
//   Play,
//   PlayCircle,
//   RefreshCw,
//   Rocket,
//   Settings,
//   ShoppingCart,
//   SlidersHorizontal,
//   UserCheck,
//   Users,
//   Volume2,
//   X,
//   Zap,
// } from "lucide-react";
// import HowItWorks from "@/components/calling-agent/HowItWorks";

// const industriesStrip = [
//   { name: "Real Estate", icon: Building2 },
//   { name: "Recruitment", icon: Users },
//   { name: "Education", icon: GraduationCap },
//   { name: "Healthcare", icon: HeartPulse },
//   { name: "eCommerce", icon: ShoppingCart },
//   { name: "Consulting", icon: BriefcaseBusiness },
// ];

// const conversationCards = [
//   {
//     title: "Inbound Call Handling",
//     description:
//       "Answer customer calls, resolve queries, share information and capture leads automatically.",
//     icon: PhoneCall,
//     tintBg: "bg-[#ede9fe]",
//     tintFg: "text-[#6d28d9]",
//   },
//   {
//     title: "Outbound Lead Follow-ups",
//     description:
//       "Automatically call new leads, nurture them with personalized conversations and drive conversions.",
//     icon: PhoneOutgoing,
//     tintBg: "bg-[#dbeafe]",
//     tintFg: "text-[#2563eb]",
//   },
//   {
//     title: "Smart Call Qualification",
//     description:
//       "Ask relevant questions, understand customer intent, qualify leads and share them with your team or CRM.",
//     icon: UserCheck,
//     tintBg: "bg-[#e0e7ff]",
//     tintFg: "text-[#4338ca]",
//   },
// ];




// const capabilityCards = [
//   {
//     title: "Human-like Voice",
//     description: "Natural, clear and brand-aligned voices.",
//     icon: Mic,
//     tintBg: "bg-[#ede9fe]",
//     tintFg: "text-[#6d28d9]",
//   },
//   {
//     title: "Multi-language",
//     description: "Hindi, English & Hinglish support.",
//     icon: Globe,
//     tintBg: "bg-[#dbeafe]",
//     tintFg: "text-[#2563eb]",
//   },
//   {
//     title: "Always Available",
//     description: "Handle calls 24/7, without any breaks.",
//     icon: RefreshCw,
//     tintBg: "bg-[#dbeafe]",
//     tintFg: "text-[#2563eb]",
//   },
//   {
//     title: "Real-time Response",
//     description: "Low-latency, natural conversations.",
//     icon: Zap,
//     tintBg: "bg-[#fef3c7]",
//     tintFg: "text-[#f59e0b]",
//   },
//   {
//     title: "CRM Integration",
//     description: "Sync leads, calls and conversation data.",
//     icon: Database,
//     tintBg: "bg-[#dcfce7]",
//     tintFg: "text-[#16a34a]",
//   },
//   {
//     title: "Appointment Booking",
//     description: "Book and manage appointments automatically.",
//     icon: CalendarCheck2,
//     tintBg: "bg-[#ede9fe]",
//     tintFg: "text-[#6d28d9]",
//   },
//   {
//     title: "Call Analytics",
//     description: "Call logs, summaries and performance reports.",
//     icon: BarChart3,
//     tintBg: "bg-[#e0e7ff]",
//     tintFg: "text-[#4f46e5]",
//   },
//   {
//     title: "Custom Workflows",
//     description: "Configure scripts, flows and business rules.",
//     icon: SlidersHorizontal,
//     tintBg: "bg-[#e0e7ff]",
//     tintFg: "text-[#4338ca]",
//   },
// ];

// const setupSteps = [
//   {
//     title: "1. Configure",
//     description: "Set your business details, call goals and use case.",
//     icon: Settings,
//     tintBg: "bg-[#ede9fe]",
//     tintFg: "text-[#7c3aed]",
//   },
//   {
//     title: "2. Build & Train",
//     description: "Add your call script, FAQs and knowledge base.",
//     icon: Mic,
//     tintBg: "bg-[#dbeafe]",
//     tintFg: "text-[#2563eb]",
//   },
//   {
//     title: "3. Integrate",
//     description: "Connect with your CRM, telephony and workflows.",
//     icon: Phone,
//     tintBg: "bg-[#dcfce7]",
//     tintFg: "text-[#22c55e]",
//   },
//   {
//     title: "4. Go Live",
//     description:
//       "Start handling calls, generating leads and booking appointments.",
//     icon: Rocket,
//     tintBg: "bg-[#ede9fe]",
//     tintFg: "text-[#7c3aed]",
//   },
// ];

// const industryUseCases = [
//   {
//     title: "Real Estate",
//     description: "Lead calling, site visit scheduling & follow-ups.",
//     icon: Building2,
//     tintBg: "bg-[#dbeafe]",
//     tintFg: "text-[#2563eb]",
//   },
//   {
//     title: "Recruitment",
//     description: "Candidate screening & interview scheduling.",
//     icon: Users,
//     tintBg: "bg-[#ede9fe]",
//     tintFg: "text-[#7c3aed]",
//   },
//   {
//     title: "Education",
//     description: "Student enquiry & admission support.",
//     icon: GraduationCap,
//     tintBg: "bg-[#e0e7ff]",
//     tintFg: "text-[#4f46e5]",
//   },
//   {
//     title: "Healthcare",
//     description: "Appointment booking & patient follow-ups.",
//     icon: HeartPulse,
//     tintBg: "bg-[#ede9fe]",
//     tintFg: "text-[#7c3aed]",
//   },
//   {
//     title: "eCommerce",
//     description: "Order updates & customer support.",
//     icon: ShoppingCart,
//     tintBg: "bg-[#ede9fe]",
//     tintFg: "text-[#6d28d9]",
//   },
//   {
//     title: "Consulting",
//     description: "Client outreach & meeting scheduling.",
//     icon: BriefcaseBusiness,
//     tintBg: "bg-[#dbeafe]",
//     tintFg: "text-[#2563eb]",
//   },
// ];

// const sampleScripts = [
//   {
//     industry: "Real Estate",
//     language: "English + Hinglish",
//     duration: "00:24",
//     lines: [
//       {
//         speaker: "AI Agent",
//         text: "Namaste! Calling regarding your 3 BHK apartment enquiry. Would you like pricing and floor plans?",
//       },
//       {
//         speaker: "Customer",
//         text: "Yes, please share the starting price and book a site visit for Friday morning.",
//       },
//       {
//         speaker: "AI Agent",
//         text: "Done! Your site visit is scheduled for Friday, 10:30 AM and details have been sent to your WhatsApp.",
//       },
//     ],
//   },
//   {
//     industry: "Healthcare",
//     language: "English",
//     duration: "00:22",
//     lines: [
//       {
//         speaker: "AI Agent",
//         text: "Hello! Calling from CarePlus Clinic to confirm your appointment tomorrow.",
//       },
//       {
//         speaker: "Customer",
//         text: "Could we move it to Friday at 10:30 AM?",
//       },
//       {
//         speaker: "AI Agent",
//         text: "Your appointment has been rescheduled to Friday, 10:30 AM. You will receive an SMS confirmation shortly.",
//       },
//     ],
//   },
// ];

// export default function AiCallingAgent() {
//   const [voiceModalOpen, setVoiceModalOpen] = useState(false);
//   const [selectedIndustry, setSelectedIndustry] = useState("Real Estate");
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [activeLine, setActiveLine] = useState(0);

//   const activeScript =
//     sampleScripts.find((s) => s.industry === selectedIndustry) ||
//     sampleScripts[0];

//   useEffect(() => {
//     if (!voiceModalOpen) {
//       setIsPlaying(false);
//       setActiveLine(0);
//       if (typeof window !== "undefined" && "speechSynthesis" in window) {
//         window.speechSynthesis.cancel();
//       }
//     }
//   }, [voiceModalOpen]);

//   useEffect(() => {
//     if (!isPlaying) return;
//     const line = activeScript.lines[activeLine];
//     if (typeof window !== "undefined" && "speechSynthesis" in window && line) {
//       window.speechSynthesis.cancel();
//       const utterance = new SpeechSynthesisUtterance(line.text);
//       utterance.rate = 1.02;
//       utterance.pitch = line.speaker === "AI Agent" ? 1.08 : 0.94;
//       utterance.onend = () => {
//         if (activeLine < activeScript.lines.length - 1) {
//           setActiveLine((prev) => prev + 1);
//         } else {
//           setIsPlaying(false);
//           setActiveLine(0);
//         }
//       };
//       window.speechSynthesis.speak(utterance);
//       return () => {
//         window.speechSynthesis.cancel();
//       };
//     }

//     const timer = setTimeout(() => {
//       if (activeLine < activeScript.lines.length - 1) {
//         setActiveLine((prev) => prev + 1);
//       } else {
//         setIsPlaying(false);
//         setActiveLine(0);
//       }
//     }, 3000);

//     return () => clearTimeout(timer);
//   }, [isPlaying, activeLine, activeScript]);

//   return (
//     <main className="bg-page-backdrop min-h-screen overflow-hidden text-[#10183e]">
//       {/* HERO SECTION */}
//       <section className="relative mx-auto max-w-[1380px] px-5 pb-6 pt-8 sm:px-8 lg:px-10 lg:pb-8 lg:pt-24">
//         <div className="grid items-center gap-8 lg:grid-cols-[1.03fr_0.97fr]">
//           {/* Hero Content */}
//           <div className="relative z-10">
//             <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-[#eae8ff]/95 px-4 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#5b3df5] shadow-sm">
//               <AudioLines size={14} className="text-[#5b3df5]" />
//               AI Voice Calling Agent
//             </div>

//             <h1 className="max-w-[660px] text-[38px] font-black leading-[1.08] tracking-[-1.6px] text-[#0c174a] sm:text-5xl lg:text-[54px]">
//               Conversations That
//               <br />
//               Convert.{" "}
//               <span className="relative inline-block">
//                 <span className="text-brand-gradient">Calls That Scale.</span>
//                 <svg
//                   aria-hidden="true"
//                   viewBox="0 0 280 16"
//                   fill="none"
//                   className="pointer-events-none absolute -bottom-2 left-0 w-full"
//                 >
//                   <path
//                     d="M4 11C78 4 185 3 276 8"
//                     stroke="url(#heroUnderlineGrad)"
//                     strokeWidth="4"
//                     strokeLinecap="round"
//                   />
//                   <defs>
//                     <linearGradient
//                       id="heroUnderlineGrad"
//                       x1="0"
//                       y1="0"
//                       x2="280"
//                       y2="0"
//                       gradientUnits="userSpaceOnUse"
//                     >
//                       <stop offset="0%" stopColor="#5b3df5" />
//                       <stop offset="100%" stopColor="#2563eb" />
//                     </linearGradient>
//                   </defs>
//                 </svg>
//               </span>
//             </h1>

//             <p className="mt-6 max-w-[540px] text-[15px] leading-[1.65] text-slate-700 sm:text-base">
//               Human-like AI voice agents that handle inbound and outbound calls,
//               qualify leads, answer queries and book appointments — 24/7, at
//               scale.
//             </p>

//             <div className="mt-6 flex flex-wrap items-center gap-3.5">
//               <Link
//                 href="/contact"
//                 className="bg-brand-gradient shadow-brand-btn flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5"
//               >
//                 Book a Free Demo <ArrowRight size={17} />
//               </Link>

//               <button
//                 type="button"
//                 onClick={() => setVoiceModalOpen(true)}
//                 className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-white/85 px-6 py-3 text-sm font-bold text-slate-900 shadow-sm transition hover:border-indigo-400 hover:bg-indigo-50"
//               >
//                 <PlayCircle size={18} />
//                 Hear AI Agent
//               </button>
//             </div>

//             <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[13px] font-semibold text-slate-800">
//               <span className="flex items-center gap-2">
//                 <Languages size={17} className="text-[#4f46e5]" />
//                 Natural Hindi &amp; English
//               </span>
//               <span className="hidden h-4 w-px bg-indigo-200 sm:block" />
//               <span className="flex items-center gap-2">
//                 <PhoneCall size={16} className="text-[#4f46e5]" />
//                 Inbound + Outbound
//               </span>
//               <span className="hidden h-4 w-px bg-indigo-200 sm:block" />
//               <span className="flex items-center gap-2">
//                 <Clock size={16} className="text-[#4f46e5]" />
//                 24/7 Availability
//               </span>
//             </div>
//           </div>

//           {/* Hero Visual */}
//           <div className="relative mx-auto flex w-full max-w-[600px] items-center justify-center">
//             {/* Soft blue ambient glow */}
//   <div className="pointer-events-none absolute left-[10%] top-[15%] h-[280px] w-[280px] rounded-full bg-blue-400/30 blur-[100px]" />

//   {/* Indigo center glow */}
//   <div className="pointer-events-none absolute left-[30%] top-[20%] h-[300px] w-[300px] rounded-full bg-indigo-500/30 blur-[110px]" />

//   {/* Purple side glow */}
//   <div className="pointer-events-none absolute right-[5%] top-[35%] h-[260px] w-[260px] rounded-full bg-purple-400/30 blur-[100px]" />

//   {/* Bottom blue-purple glow */}
//   <div className="pointer-events-none absolute bottom-[2%] left-[20%] h-[150px] w-[65%] rounded-full bg-gradient-to-r from-blue-400/20 via-indigo-500/25 to-purple-400/20 blur-[65px]" />

//             <div className="relative z-10 w-full">
//               <Image
//                 src="/calling-agent/calling-agent-hero.png"
//                 alt="AI WorksForce voice calling agent"
//                 width={750}
//                 height={650}
//                 priority
//                 className="relative z-10 mx-auto h-auto max-h-[430px] w-full object-contain drop-shadow-[0_20px_30px_rgba(79,70,229,0.18)]"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* BUILT FOR EVERY CONVERSATION */}
//       <section className="relative z-20 mx-auto max-w-[1380px] px-5 pb-10 pt-2 sm:px-8 lg:px-10">
//         <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-indigo-100 bg-white/85 px-6 py-4 shadow-[0_8px_25px_rgba(79,70,229,0.08)] backdrop-blur-xl lg:flex-row lg:rounded-full lg:px-8">
//           <div className="shrink-0 text-center text-[13px] font-bold uppercase leading-tight tracking-[0.03em] text-[#111a49] lg:text-left">
//             Built For Every
//             <br className="hidden lg:block" /> Conversation
//           </div>

//           <div className="hidden h-8 w-px bg-indigo-200 lg:block" />

//           <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-between lg:pl-4">
//             {industriesStrip.map((industry) => {
//               const Icon = industry.icon;
//               return (
//                 <div
//                   key={industry.name}
//                   className="flex items-center gap-2 whitespace-nowrap text-[13.5px] font-bold text-slate-800"
//                 >
//                   <Icon size={19} className="text-[#4f46e5]" strokeWidth={2} />
//                   {industry.name}
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* ONE AI CALLING AGENT. EVERY CUSTOMER CONVERSATION. */}
//       <section className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
//         <div className="mx-auto max-w-[780px] text-center">
//           <h2 className="text-[28px] font-bold leading-tight tracking-tight text-[#10183e] sm:text-[34px]">
//             One AI Calling Agent.{" "}
//             <span className="text-brand-gradient">
//               Every Customer Conversation.
//             </span>
//           </h2>
//           <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate-700 sm:text-[15.5px]">
//             Automate calls, engage leads, and move conversations to the next
//             step — all with a human-like AI voice.
//           </p>
//         </div>

//         <div className="mt-8 grid gap-5 md:grid-cols-3">
//           {conversationCards.map((card) => {
//             const Icon = card.icon;
//             return (
//               <div
//                 key={card.title}
//                 className="flex items-start gap-4 rounded-[20px] border border-white bg-white/85 p-5 shadow-brand-card backdrop-blur-sm transition hover:-translate-y-1 sm:p-6"
//               >
//                 <div
//                   className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl ${card.tintBg} ${card.tintFg}`}
//                 >
//                   <Icon size={25} strokeWidth={2} />
//                 </div>
//                 <div className="min-w-0">
//                   <h3 className="text-[16px] font-bold text-[#0f172a]">
//                     {card.title}
//                   </h3>
//                   <p className="mt-1.5 text-[13px] leading-[1.55] text-slate-600">
//                     {card.description}
//                   </p>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </section>

//       {/* KEY CAPABILITIES */}
//       <section className="mx-auto max-w-[1380px] px-5 py-10 sm:px-8 lg:px-10">
//         <div className="grid items-center gap-8 lg:grid-cols-[0.34fr_0.66fr]">
//           <div>
//             <span className="inline-flex rounded-full bg-[#eae8ff] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#5b3df5]">
//               Key Capabilities
//             </span>

//             <h2 className="mt-3.5 text-[28px] font-bold leading-[1.15] tracking-tight text-[#10183e] sm:text-[34px]">
//               A Smarter, Scalable Voice Agent for Your Business
//             </h2>

//             <p className="mt-3 text-[14.5px] leading-[1.6] text-slate-700">
//               Everything you need to automate, manage and scale customer
//               conversations.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
//             {capabilityCards.map((cap) => {
//               const Icon = cap.icon;
//               return (
//                 <div
//                   key={cap.title}
//                   className="rounded-[18px] border border-white bg-white/90 p-4 shadow-[0_8px_22px_-8px_rgba(79,70,229,0.1)] transition hover:-translate-y-0.5"
//                 >
//                   <div
//                     className={`flex h-10 w-10 items-center justify-center rounded-xl ${cap.tintBg} ${cap.tintFg}`}
//                   >
//                     <Icon size={20} strokeWidth={2.2} />
//                   </div>
//                   <h3 className="mt-3 text-[14px] font-bold text-[#0f172a]">
//                     {cap.title}
//                   </h3>
//                   <p className="mt-1 text-[12px] leading-[1.45] text-slate-600">
//                     {cap.description}
//                   </p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* HOW IT WORKS */}
//      <HowItWorks/>

//       {/* USE CASES BY INDUSTRY */}
//       <section className="mx-auto max-w-[1380px] px-5 py-8 sm:px-8 lg:px-10">
//         <div className="text-center">
//           <span className="inline-flex rounded-full bg-[#eae8ff] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#5b3df5]">
//             Use Cases By Industry
//           </span>

//           <h2 className="mt-3 text-[28px] font-bold leading-tight tracking-tight text-[#10183e] sm:text-[34px]">
//             Real Business Impact Across Industries
//           </h2>

//           <p className="mt-2 text-[14.5px] text-slate-700 sm:text-[15.5px]">
//             Deploy AI calling agents for your specific business needs and see
//             measurable results.
//           </p>
//         </div>

//         <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
//           {industryUseCases.map((item) => {
//             const Icon = item.icon;
//             return (
//               <Link
//                 href="/use-cases"
//                 key={item.title}
//                 className="group flex flex-col items-start rounded-[18px] border border-white bg-white/90 p-4 shadow-[0_8px_22px_-8px_rgba(79,70,229,0.1)] transition hover:-translate-y-1 hover:border-indigo-200"
//               >
//                 <div
//                   className={`flex h-10 w-10 items-center justify-center rounded-xl transition group-hover:scale-105 ${item.tintBg} ${item.tintFg}`}
//                 >
//                   <Icon size={20} strokeWidth={2.1} />
//                 </div>
//                 <h3 className="mt-3 text-[15px] font-bold text-[#0f172a]">
//                   {item.title}
//                 </h3>
//                 <p className="mt-1 text-[12px] leading-[1.45] text-slate-600">
//                   {item.description}
//                 </p>
//               </Link>
//             );
//           })}
//         </div>
//       </section>

//       {/* FINAL CTA */}
//       <section className="mx-auto max-w-[1380px] px-5 pb-8 pt-4 sm:px-8 lg:px-10">
//         <div className="bg-cta-banner relative overflow-hidden rounded-[28px] px-6 py-8 text-white shadow-[0_15px_40px_rgba(79,70,229,0.25)] sm:px-10 lg:px-12">
//           <div className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full border border-white/15" />
//           <div className="pointer-events-none absolute -bottom-32 left-20 h-72 w-72 rounded-full border border-white/15" />
//           <div className="pointer-events-none absolute -right-16 -top-28 h-80 w-80 rounded-full border border-white/15" />
//           <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_50%,rgba(255,255,255,0.16),transparent_38%)]" />

//           <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
//             <h2 className="text-[28px] font-black leading-[1.12] tracking-tight sm:text-[34px]">
//               Ready to Automate Your
//               <br />
//               Business Calls?
//             </h2>

//             <div className="hidden h-14 w-px bg-white/30 lg:block" />

//             <p className="max-w-[360px] text-sm leading-relaxed text-white/95">
//               Book a personalized demo and see how the AI Calling Agent can work
//               for your business.
//             </p>

//             <Link
//               href="/contact"
//               className="flex items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-white px-6 py-3.5 text-sm font-bold text-[#0f172a] shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
//             >
//               <CalendarCheck2 size={18} className="text-[#4f46e5]" />
//               Book a Free Demo
//               <ArrowRight size={17} />
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* VOICE DEMO MODAL */}
//       {voiceModalOpen && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm"
//           role="dialog"
//           aria-modal="true"
//         >
//           <div className="w-full max-w-xl rounded-[24px] border border-indigo-100 bg-white p-6 shadow-2xl sm:p-7">
//             <div className="flex items-start justify-between gap-4">
//               <div>
//                 <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eae8ff] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#5b3df5]">
//                   <Volume2 size={13} />
//                   Sample Voice Call
//                 </span>
//                 <h3 className="mt-2.5 text-xl font-bold text-[#0f172a]">
//                   Hear the AI Calling Agent in Action
//                 </h3>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setVoiceModalOpen(false)}
//                 aria-label="Close voice demo"
//                 className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
//               >
//                 <X size={18} />
//               </button>
//             </div>

//             <div className="mt-4 flex flex-wrap gap-2">
//               {sampleScripts.map((script) => (
//                 <button
//                   key={script.industry}
//                   type="button"
//                   onClick={() => {
//                     setIsPlaying(false);
//                     setActiveLine(0);
//                     setSelectedIndustry(script.industry);
//                   }}
//                   className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
//                     selectedIndustry === script.industry
//                       ? "bg-brand-gradient text-white shadow-sm"
//                       : "border border-indigo-100 bg-[#f4f7ff] text-slate-700 hover:bg-indigo-50"
//                   }`}
//                 >
//                   {script.industry}
//                 </button>
//               ))}
//             </div>

//             <div className="mt-5 flex items-center gap-3 rounded-2xl border border-indigo-100 bg-[#f8faff] p-4">
//               <button
//                 type="button"
//                 onClick={() => {
//                   if (isPlaying) {
//                     setIsPlaying(false);
//                     if (
//                       typeof window !== "undefined" &&
//                       "speechSynthesis" in window
//                     ) {
//                       window.speechSynthesis.cancel();
//                     }
//                   } else {
//                     setActiveLine(0);
//                     setIsPlaying(true);
//                   }
//                 }}
//                 className="bg-brand-gradient shadow-brand-btn flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white"
//                 aria-label={isPlaying ? "Pause sample" : "Play sample"}
//               >
//                 {isPlaying ? (
//                   <Pause size={18} />
//                 ) : (
//                   <Play size={18} className="ml-0.5" />
//                 )}
//               </button>
//               <div className="min-w-0 flex-1">
//                 <div className="flex items-center justify-between text-xs font-bold text-slate-800">
//                   <span>
//                     {activeScript.industry} Agent · {activeScript.language}
//                   </span>
//                   <span className="tabular-nums text-slate-500">
//                     {activeScript.duration}
//                   </span>
//                 </div>
//               </div>
//             </div>

//             <div className="mt-4 space-y-2.5">
//               {activeScript.lines.map((line, index) => (
//                 <div
//                   key={index}
//                   className={`rounded-xl border px-3.5 py-2.5 text-[13px] leading-relaxed ${
//                     isPlaying && activeLine === index
//                       ? "border-indigo-300 bg-indigo-50/70 text-slate-900"
//                       : "border-slate-100 bg-slate-50/70 text-slate-700"
//                   }`}
//                 >
//                   <span
//                     className={`mr-2 text-xs font-bold ${
//                       line.speaker === "AI Agent"
//                         ? "text-indigo-700"
//                         : "text-slate-900"
//                     }`}
//                   >
//                     {line.speaker}:
//                   </span>
//                   {line.text}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}
//     </main>
//   );
// }