
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from "lucide-react";

const howItWorksSteps = [
  {
    step: "01",
    title: "Create Your Agent",
    description:
      "Get started by naming your AI agent, selecting its primary use case, and choosing a natural voice in Hindi, English, or Hinglish.",
    image: "/calling-agent/create-voice-agent-page.jpeg",
    alt: "Create AI voice agent setup page",
  },
  {
    step: "02",
    title: "Configure Your Agent",
    description:
      "Customize your agent's behavior with call scripts, prompts, FAQs, and business knowledge so it handles conversations accurately.",
    image: "/calling-agent/create-agent-popup.jpeg",
    alt: "Configure AI agent settings popup",
  },
  {
    step: "03",
    title: "Bulk Calling",
    description:
      "Launch automated outbound calling campaigns to reach hundreds of leads or customers at once with personalized conversations.",
    image: "/calling-agent/customer-outreact-calling-page.jpeg",
    alt: "Bulk customer outreach calling dashboard",
  },
  {
    step: "04",
    title: "See Logs",
    description:
      "Review detailed call logs, transcripts, summaries, and outcomes in one place to track performance and follow up on leads.",
    image: "/calling-agent/ai-calling-logs-page.jpeg",
    alt: "AI calling logs and transcripts dashboard",
  },
];

export default function HowItWorks() {
  const [selectedImage, setSelectedImage] = useState<
    (typeof howItWorksSteps)[number] | null
  >(null);

  const [zoom, setZoom] = useState(1);

  const closeModal = () => {
    setSelectedImage(null);
    setZoom(1);
  };

  const openModal = (
    item: (typeof howItWorksSteps)[number]
  ) => {
    setSelectedImage(item);
    setZoom(1);
  };

  const zoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.25, 3));
  };

  const zoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.25, 0.5));
  };

  const resetZoom = () => setZoom(1);

  // Keyboard controls
  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "+" || e.key === "=") zoomIn();
      if (e.key === "-") zoomOut();
      if (e.key === "0") resetZoom();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  // Prevent background scrolling while popup is open
  useEffect(() => {
    if (!selectedImage) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedImage]);

  return (
    <>
      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-10">

        {/* Section Header */}
        <div className="text-center">
          <span className="inline-flex rounded-full bg-[#eae8ff] px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.06em] text-[#5b3df5] shadow-sm">
            How It Works
          </span>

          <h2 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight text-[#0f172a] sm:text-[34px]">
            Set Up Your AI Calling Agent in{" "}
            <span className="text-brand-gradient">
              4 Simple Steps
            </span>
          </h2>

          <p className="mt-1.5 text-[14px] text-slate-700 sm:text-[15px]">
            Get your AI voice agent up and running in days, not weeks.
          </p>
        </div>

        {/* Four Steps */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:flex lg:items-start lg:gap-2.5">

          {howItWorksSteps.map((item, index) => (
            <div key={item.step} className="contents">

              <div className="flex flex-1 flex-col min-w-0">

                {/* Clickable Image Frame */}
                <button
                  type="button"
                  onClick={() => openModal(item)}
                  aria-label={`View ${item.alt} in full size`}
                  className="group relative h-[175px] w-full overflow-hidden rounded-[18px] border-2 border-white bg-white/90 text-left shadow-[0_12px_30px_-8px_rgba(79,70,229,0.16)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_16px_35px_-8px_rgba(79,70,229,0.28)]"
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Hover Preview */}
                  <div className="absolute inset-0 flex items-center justify-center bg-indigo-950/0 transition-all duration-300 group-hover:bg-indigo-950/25">
                    <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-indigo-700 opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100">
                      <ZoomIn size={16} />
                      View Image
                    </span>
                  </div>
                </button>

                {/* Step Content */}
                <div className="mt-4 flex items-start gap-3 px-0.5">

                  <span className="bg-brand-gradient mt-0.5 inline-flex h-7 min-w-[38px] shrink-0 items-center justify-center rounded-full px-2.5 text-[12px] font-bold tabular-nums text-white shadow-[0_6px_14px_-4px_rgba(79,70,229,0.5)]">
                    {item.step}
                  </span>

                  <div className="min-w-0">
                    <h3 className="text-[15.5px] font-extrabold leading-snug text-[#0f172a]">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-[12px] leading-[1.45] text-slate-700">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Arrow Connector */}
              {index < howItWorksSteps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden h-[175px] shrink-0 items-center justify-center px-0.5 text-[#4f46e5] lg:flex"
                >
                  <ArrowRight size={17} strokeWidth={2.2} />
                </div>
              )}

            </div>
          ))}
        </div>
      </section>

      {/* IMAGE PREVIEW POPUP */}
    
{/* PREMIUM IMAGE PREVIEW POPUP */}
{selectedImage && (
  <div
    className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-lg sm:p-6"
    onClick={closeModal}
  >
    <div
      role="dialog"
      aria-modal="true"
      aria-label={selectedImage.alt}
      className="relative flex h-[90vh] max-h-[850px] w-full max-w-6xl flex-col overflow-hidden rounded-[24px] border border-white/70 bg-white shadow-[0_30px_100px_rgba(15,23,42,0.3)]"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-slate-100 bg-white px-5 py-4 sm:px-7">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-purple-100 text-indigo-600">
            <ZoomIn size={20} />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm font-extrabold text-slate-900 sm:text-base">
              {selectedImage.alt}
            </h3>
            <p className="mt-0.5 text-[11px] font-medium text-slate-500 sm:text-xs">
              Image Preview · Explore in detail
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={closeModal}
          aria-label="Close preview"
          className="group ml-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition-all duration-200 hover:rotate-90 hover:border-red-200 hover:bg-red-50 hover:text-red-500"
        >
          <X size={19} />
        </button>
      </div>

      {/* Image Viewing Area */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-auto bg-[#f6f7fb] p-4 sm:p-8"
        onWheel={(e) => {
          if (e.deltaY < 0) zoomIn();
          else zoomOut();
        }}
      >
        {/* Soft ambient background */}
        <div className="pointer-events-none absolute left-[15%] top-[15%] h-56 w-56 rounded-full bg-indigo-200/30 blur-[90px]" />
        <div className="pointer-events-none absolute bottom-[10%] right-[15%] h-56 w-56 rounded-full bg-purple-200/30 blur-[90px]" />

        {/* Image */}
        <div className="relative z-10 flex items-center justify-center">
          <Image
            src={selectedImage.image}
            alt={selectedImage.alt}
            width={1600}
            height={1200}
            priority
            className="h-auto max-h-[65vh] w-auto max-w-full rounded-xl object-contain shadow-[0_15px_45px_rgba(15,23,42,0.12)] transition-transform duration-200"
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: "center",
            }}
          />
        </div>

        {/* Zoom hint */}
        <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/80 bg-white/85 px-4 py-2 text-[10px] font-semibold text-slate-500 shadow-sm backdrop-blur-md sm:text-xs">
          Scroll to zoom · ESC to close
        </div>
      </div>

      {/* Modern Zoom Toolbar */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-100 bg-white px-4 py-3 sm:px-7 sm:py-4">

        {/* Zoom Percentage */}
        <div className="hidden items-center gap-2 sm:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-xs font-semibold text-slate-500">
            Preview mode
          </span>
        </div>

        {/* Controls */}
        <div className="mx-auto flex items-center gap-2 sm:mx-0">

          {/* Zoom Out */}
          <button
            type="button"
            onClick={zoomOut}
            disabled={zoom <= 0.5}
            aria-label="Zoom out"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition-all duration-200 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ZoomOut size={18} />
          </button>

          {/* Percentage */}
          <div className="flex h-10 min-w-[72px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-3">
            <span className="text-sm font-bold tabular-nums text-slate-800">
              {Math.round(zoom * 100)}%
            </span>
          </div>

          {/* Zoom In */}
          <button
            type="button"
            onClick={zoomIn}
            disabled={zoom >= 3}
            aria-label="Zoom in"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition-all duration-200 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ZoomIn size={18} />
          </button>

          {/* Reset */}
          <button
            type="button"
            onClick={resetZoom}
            className="ml-1 flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 text-xs font-bold text-white shadow-[0_5px_15px_rgba(99,102,241,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(99,102,241,0.35)] active:translate-y-0 sm:px-5 sm:text-sm"
          >
            <RotateCcw size={15} />
            Reset
          </button>
        </div>

        {/* Close Button */}
        <button
          type="button"
          onClick={closeModal}
          className="hidden rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 sm:block"
        >
          Close
        </button>
      </div>
    </div>
  </div>
)}

    </>
  );
}
