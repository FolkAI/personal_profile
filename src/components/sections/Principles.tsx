import { principles, vision } from "@/content/whats-next";

export default function Principles() {
  return (
    <section id="principles" className="bg-warm-100/50 py-20 lg:py-28">
      <div className="px-6 lg:px-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h3 className="font-serif font-bold text-2xl lg:text-3xl text-navy-900 mb-3">
            My principles for the journey ahead
          </h3>
          <p className="text-sm text-slate-500">
            These are the values and habits that guide how I work, learn and live.
          </p>
        </div>

        {/* Principles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4 mb-16">
          {principles.map((principle) => (
            <div
              key={principle.title}
              className="bg-white/70 rounded-xl p-5 text-center hover:bg-white hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={principle.icon} />
                </svg>
              </div>
              <p className="text-sm font-semibold text-navy-900 mb-2">
                {principle.title}
              </p>
              <p className="text-xs text-slate-500 leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>

        {/* Vision Banner */}
        <div className="mb-8">
          <div className="bg-navy-900 rounded-2xl overflow-hidden flex flex-col lg:flex-row">
            <div className="p-8 lg:p-10 lg:w-[55%] flex flex-col lg:flex-row gap-8">
              {/* Left — The vision */}
              <div className="lg:w-1/2 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white mb-2">{vision.title}</p>
                  <p className="text-xs text-white/60 leading-relaxed">{vision.description}</p>
                </div>
              </div>

              {/* Right — Quote */}
              <div className="lg:w-1/2 flex items-start gap-3">
                <span className="text-3xl text-white/20 font-serif leading-none">&ldquo;</span>
                <div>
                  <p className="text-sm text-white/80 leading-relaxed whitespace-pre-line">
                    {vision.quote}
                  </p>
                  <p className="text-sm text-accent mt-3">— {vision.author}</p>
                </div>
              </div>
            </div>

            {/* Photo */}
            <div className="hidden lg:block lg:w-[45%] shrink-0">
              <img
                src="/journey-long.png"
                alt=""
                className="w-full h-full object-cover object-right"
              />
            </div>
          </div>
        </div>

        {/* Starting now */}
        <div className="bg-white/70 rounded-xl p-5 text-center">
          <p className="text-sm font-semibold text-navy-900 flex items-center justify-center gap-2 mb-1">
            <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
            </svg>
            Starting now.
          </p>
          <p className="text-xs text-slate-500">
            This page is intentionally blank for now — the places, projects and stories will be added over time.
          </p>
        </div>
      </div>
    </section>
  );
}
