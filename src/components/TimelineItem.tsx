"use client";

import type { Step } from "@/content/journey";

interface TimelineItemProps {
  step: Step;
  isActive: boolean;
  onClick: () => void;
}

export default function TimelineItem({
  step,
  isActive,
  onClick,
}: TimelineItemProps) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-2 min-w-[6.5rem] px-2 py-3 rounded-xl transition-all cursor-pointer ${
        isActive ? "bg-white shadow-md scale-105" : "hover:bg-white/50"
      }`}
    >
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-[3px] border-white shadow-sm"
        style={{ backgroundColor: step.color }}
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
            d={step.icon}
          />
        </svg>
      </div>
      <div className="text-center">
        <p
          className="text-xs font-bold"
          style={{ color: step.color }}
        >
          {String(step.step).padStart(2, "0")}
        </p>
        <p className="text-xs font-semibold text-navy-900 mt-0.5 leading-tight">
          {step.title}
        </p>
        <p className="text-[0.65rem] text-slate-400 leading-tight mt-0.5">
          {step.subtitle}
        </p>
      </div>
    </button>
  );
}
