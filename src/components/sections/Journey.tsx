"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { steps, journeyMeta, journeyFooter } from "@/content/journey";
import TimelineItem from "@/components/TimelineItem";

export default function Journey() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const activeStep = activeIndex !== null ? steps[activeIndex] : null;

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, [checkScroll]);

  function scroll(direction: "left" | "right") {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -300 : 300,
      behavior: "smooth",
    });
  }

  return (
    <section id="journey" className="bg-warm-100/50 py-20 lg:py-28 relative overflow-hidden">
      {/* Background image — top right */}
      <div className="hidden lg:block absolute top-0 right-0 w-[55%] h-[40%]">
        <img
          src="/journey.png"
          alt=""
          className="w-full h-full object-cover object-right"
          style={{
            maskImage: "linear-gradient(to bottom, black 40%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 40%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative z-10 px-6 lg:pl-16 lg:pr-8">
        {/* Header */}
        <div className="max-w-2xl mb-10">
          <h2 className="font-serif font-bold text-3xl lg:text-5xl text-navy-900 leading-tight mb-6">
            {journeyMeta.subtitle}
          </h2>
          <p className="text-base lg:text-lg text-slate-500 leading-relaxed">
            {journeyMeta.description}
          </p>
        </div>

        {/* Timeline Row */}
        <div className="relative">
          {/* Left Arrow */}
          {canScrollLeft && (
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-[2rem] -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-slate-400 hover:text-navy-900 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {/* Connecting line behind circles */}
          <div className="absolute left-0 right-0 top-[2rem] h-[2px] bg-warm-200 z-0" />

          {/* Timeline */}
          <div
            ref={scrollRef}
            onScroll={checkScroll}
            className="relative z-[1] flex gap-2 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
          >
            {steps.map((step, index) => (
              <div key={step.step} className="snap-center">
                <TimelineItem
                  step={step}
                  isActive={activeIndex === index}
                  onClick={() =>
                    setActiveIndex(activeIndex === index ? null : index)
                  }
                />
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-[2rem] -translate-y-1/2 translate-x-4 z-10 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-slate-400 hover:text-navy-900 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>

        {/* Detail Card + Footer Side by Side */}
        <div className="mt-8 flex flex-col lg:flex-row gap-6 items-start">
          {/* Expanded Detail Card */}
          {activeStep ? (
            <div className="flex-1 bg-white rounded-2xl shadow-lg p-6 lg:p-8 animate-fade-in">
              <div className="flex items-center gap-4 mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: activeStep.color }}
                >
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d={activeStep.icon}
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-navy-900">
                    {activeStep.title}
                  </h3>
                  <p className="text-xs text-accent font-medium">
                    {activeStep.subtitle}
                    {activeStep.organisation &&
                      `, ${activeStep.organisation}`}
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                {activeStep.content}
              </p>
              <div className="flex items-center gap-6 mt-4 pt-4 border-t border-warm-100 text-sm text-slate-400">
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                  </svg>
                  {activeStep.dates}
                </span>
                {activeStep.organisation && (
                  <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                    </svg>
                    {activeStep.organisation}
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center py-8">
              <p className="font-script text-lg text-slate-400">
                Click on a step to explore more
              </p>
            </div>
          )}

          {/* Side Box — "This isn't a straight line" */}
          <div className="lg:w-72 shrink-0 bg-white rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-warm-200 flex items-center justify-center text-slate-500 shrink-0">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-navy-900">
                  {journeyFooter.quote.split(".")[0]}.
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {journeyFooter.quote.split(". ").slice(1).join(". ")}
                </p>
              </div>
            </div>
            <a
              href="#whats-next"
              className="inline-flex items-center justify-center bg-navy-900 text-warm-50 px-5 py-2.5 rounded-full text-sm font-medium hover:bg-navy-800 transition-colors"
            >
              {journeyFooter.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
