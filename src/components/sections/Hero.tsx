import RoleCycler from "@/components/RoleCycler";

export default function Hero() {
  return (
    <section className="bg-warm-50 lg:h-screen lg:overflow-hidden relative">
      {/* Photo — desktop: absolute right half with curve */}
      <div
        className="hidden lg:block absolute top-0 right-0 bottom-0 w-[58%]"
        style={{
          clipPath: "ellipse(68% 150% at 72% 60%)",
        }}
      >
        <img
          src="/hero.png"
          alt="Stephen Ayre"
          className="w-full h-full object-cover"
        />

        {/* Currently Card — desktop */}
        <div className="absolute bottom-8 right-8 w-64 aspect-square bg-black/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-white/50 uppercase tracking-wider mb-3">
              Currently
            </p>
            <p className="text-sm text-white/90 leading-relaxed">
              Working on AI tools and systems that help teams do their best
              work.
            </p>
          </div>
          <a
            href="#about"
            className="inline-flex items-center gap-1 text-sm text-white/70 font-medium hover:text-white transition-colors"
          >
            More about what I do
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>

      {/* Hero Text */}
      <div className="relative z-10 px-6 lg:px-8 lg:pl-16 lg:pr-0 lg:w-1/2 lg:h-full lg:flex lg:items-center pt-24 lg:pt-0">
        <div className="space-y-[clamp(1rem,2vh,2rem)] pb-8 lg:pb-24">
          <h1
            className="font-serif font-bold leading-[1.1] tracking-tight text-navy-900"
            style={{
              fontSize: "clamp(1.75rem, 7vh, 5rem)",
              maxWidth: "clamp(22rem, 60vh, 38rem)",
            }}
          >
            To explore the world — and{" "}
            <em className="italic text-slate-500">leave things better</em> than
            I found them.
          </h1>

          <div className="w-12 h-[2px] bg-navy-900/20" />

          <RoleCycler />

          <p className="text-base lg:text-lg text-slate-500 leading-relaxed max-w-lg">
            I work at the intersection of product, technology and strategy —
            solving real problems, building useful things, and learning from
            different cultures and perspectives along the way.
          </p>

          <div className="font-script text-3xl text-navy-900 hidden lg:block">
            Stephen
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <a
              href="#journey"
              className="inline-flex items-center justify-center gap-2 bg-navy-900 text-warm-50 px-6 py-3 rounded-full text-sm font-medium hover:bg-navy-800 transition-colors"
            >
              See my journey
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 border border-navy-900/20 text-navy-900 px-6 py-3 rounded-full text-sm font-medium hover:border-navy-900/40 transition-colors"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>

      {/* Photo — mobile: below text content */}
      <div className="relative lg:hidden">
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src="/hero-mobile.png"
            alt="Stephen Ayre"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Currently Card — mobile */}
        <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-sm rounded-xl p-4 shadow-lg">
          <p className="text-xs font-medium text-white/50 uppercase tracking-wider mb-2">
            Currently
          </p>
          <p className="text-sm text-white/90 leading-relaxed">
            Working on AI tools and systems that help teams do their best work.
          </p>
          <a
            href="#about"
            className="inline-flex items-center gap-1 text-sm text-white/70 mt-2 font-medium"
          >
            More about what I do
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>

      {/* Status Bar — mobile */}
      <div className="lg:hidden px-6 py-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-500 border-t border-warm-200">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Available for contracts
        </span>
        <span className="text-slate-300">|</span>
        <span>Current location: London</span>
        <span className="text-slate-300">|</span>
        <span>Remote worldwide</span>
      </div>

      {/* Status Bar — desktop */}
      <div className="hidden lg:flex absolute bottom-8 left-16 z-10 flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          Available for contracts
        </span>
        <span className="text-slate-300">|</span>
        <span>Current location: London</span>
        <span className="text-slate-300">|</span>
        <span>Remote worldwide</span>
      </div>
    </section>
  );
}
