import { whatsNextMeta } from "@/content/whats-next";

export default function WhatsNext() {
  return (
    <section id="whats-next" className="bg-warm-50 pt-12 lg:pt-16 pb-20 lg:pb-28">
      <div className="px-6 lg:pl-16 lg:pr-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 lg:items-center">
          {/* Left — Text */}
          <div className="lg:w-[45%] z-10 space-y-6">
            <h2 className="font-serif font-bold text-3xl lg:text-5xl text-navy-900 leading-tight">
              {whatsNextMeta.title}
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              {whatsNextMeta.description}
            </p>

            {/* Why this matters */}
            <div className="bg-warm-100/70 rounded-xl p-5 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <svg className="w-7 h-7 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-navy-900">Why this matters</p>
                <p className="text-xs text-slate-500 mt-1 whitespace-pre-line">{whatsNextMeta.whyItMatters}</p>
              </div>
            </div>
          </div>

          {/* Right — Map */}
          <div className="lg:w-[80%] lg:-ml-16 relative">
            <img
              src="/figma-map.png"
              alt="World map"
              className="w-full h-auto"
              style={{
                maskImage: "radial-gradient(ellipse 70% 70% at center, black 40%, transparent 100%)",
                WebkitMaskImage: "radial-gradient(ellipse 70% 70% at center, black 40%, transparent 100%)",
              }}
            />

            {/* Script quote */}
            <div className="hidden lg:block absolute top-1/4 -right-4 max-w-[10rem]">
              <p className="font-script text-sm text-navy-900/60 leading-relaxed italic">
                {whatsNextMeta.mapQuote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
