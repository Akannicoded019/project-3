import { ArrowRight, Download, Mail } from 'lucide-react';
import { site } from '@/data/content';

export function Hero() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden pt-32 sm:pt-36 lg:pt-44">
      {/* Ambient background — subtle, performant */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-radial-fade opacity-80" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
        <div
          className="absolute inset-0 bg-grid-faint opacity-[0.4]"
          style={{
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 60% 50% at 50% 0%, black, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(ellipse 60% 50% at 50% 0%, black, transparent 70%)',
          }}
        />
      </div>

      <div className="container-content">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          {/* Copy */}
          <div className="max-w-2xl">
            <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-ink-secondary">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              Available for new projects
            </div>

            <h1
              className="animate-fade-in-up mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tightest text-ink sm:text-5xl lg:text-6xl"
              style={{ animationDelay: '60ms' }}
            >
              Akanni Abdul-Baqi
              <br className="hidden sm:block" /> Oluwaseyi{' '}
              <span className="text-ink-muted">(OmegaX)</span>
            </h1>

            <p
              className="animate-fade-in-up mt-5 text-lg font-medium text-ink sm:text-xl"
              style={{ animationDelay: '120ms' }}
            >
              {site.role}
            </p>

            <p
              className="animate-fade-in-up mt-4 max-w-xl text-pretty text-base leading-relaxed text-ink-secondary sm:text-lg"
              style={{ animationDelay: '180ms' }}
            >
              {site.tagline}
            </p>

            <div
              className="animate-fade-in-up mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: '240ms' }}
            >
              <button onClick={() => scrollTo('#projects')} className="btn-primary group">
                View Projects
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </button>
              <a href={site.resumeUrl} className="btn-ghost group" download>
                <Download size={16} />
                Download Resume
              </a>
              <button onClick={() => scrollTo('#contact')} className="btn-ghost group">
                <Mail size={16} />
                Contact Me
              </button>
            </div>
          </div>

          {/* Laptop mockup */}
          <div className="relative flex justify-center lg:justify-end">
            <LaptopMockup />
          </div>
        </div>
      </div>
    </section>
  );
}

function LaptopMockup() {
  return (
    <div
      className="animate-fade-in-up relative w-full max-w-[560px]"
      style={{ animationDelay: '300ms' }}
    >
      {/* Soft glow behind */}
      <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-accent/10 blur-3xl" />

      <div
        className="relative will-change-transform"
        style={{ animation: 'float 7s ease-in-out infinite' }}
      >
        <style>{`@keyframes float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-8px) } }`}</style>

        {/* Screen frame */}
        <div className="relative rounded-2xl border border-line bg-base-surface p-2 shadow-lift">
          <div className="relative overflow-hidden rounded-xl border border-line bg-base-bg">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 border-b border-line bg-base-surface px-3 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/80" />
              <div className="ml-3 flex-1 truncate rounded-md bg-white/[0.04] px-2.5 py-1 text-[10px] font-mono text-ink-muted">
                student-portal.omegax.dev
              </div>
            </div>

            {/* App preview — Student Portal dashboard */}
            <div className="aspect-[16/10] bg-gradient-to-b from-base-bg to-base-surface p-4 sm:p-5">
              <div className="flex h-full gap-3">
                {/* Sidebar */}
                <div className="hidden w-1/5 flex-col gap-2 sm:flex">
                  <div className="mb-2 flex items-center gap-1.5">
                    <div className="h-4 w-4 rounded bg-accent/80" />
                    <div className="h-2 w-12 rounded bg-white/15" />
                  </div>
                  {['Dashboard', 'Courses', 'Grades', 'Schedule'].map((label, i) => (
                    <div
                      key={label}
                      className={`flex items-center gap-1.5 rounded-md px-1.5 py-1.5 text-[8px] ${
                        i === 0 ? 'bg-accent/15 text-accent' : 'text-ink-muted'
                      }`}
                    >
                      <div className={`h-2 w-2 rounded-sm ${i === 0 ? 'bg-accent' : 'bg-white/15'}`} />
                      {label}
                    </div>
                  ))}
                </div>

                {/* Main content */}
                <div className="flex flex-1 flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="h-2.5 w-24 rounded bg-white/25" />
                      <div className="mt-1.5 h-1.5 w-16 rounded bg-white/10" />
                    </div>
                    <div className="h-6 w-6 rounded-full bg-white/10" />
                  </div>

                  {/* Stat cards */}
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { v: '3.78', l: 'GPA', a: 'rgba(79,140,255,0.15)' },
                      { v: '5', l: 'Courses', a: 'rgba(52,211,153,0.15)' },
                      { v: '92%', l: 'Attendance', a: 'rgba(251,191,36,0.15)' },
                    ].map((s) => (
                      <div key={s.l} className="rounded-lg border border-line bg-white/[0.02] p-2">
                        <div className="text-[10px] text-ink-muted">{s.l}</div>
                        <div className="mt-0.5 text-sm font-semibold text-ink">{s.v}</div>
                        <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/5">
                          <div
                            className="h-full rounded-full"
                            style={{ width: '72%', background: s.a }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Course list */}
                  <div className="flex-1 rounded-lg border border-line bg-white/[0.02] p-2.5">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="h-2 w-20 rounded bg-white/20" />
                      <div className="h-2 w-10 rounded bg-white/10" />
                    </div>
                    <div className="space-y-1.5">
                      {[
                        { n: 'Data Structures', g: 'A', c: 'rgba(52,211,153,0.2)' },
                        { n: 'Web Engineering', g: 'A-', c: 'rgba(79,140,255,0.2)' },
                        { n: 'Algorithms', g: 'B+', c: 'rgba(251,191,36,0.2)' },
                      ].map((row) => (
                        <div key={row.n} className="flex items-center gap-2 rounded-md bg-white/[0.02] px-2 py-1.5">
                          <div className="h-1.5 w-1.5 rounded-full" style={{ background: row.c }} />
                          <div className="flex-1 text-[9px] text-ink-secondary">{row.n}</div>
                          <div
                            className="rounded px-1.5 py-0.5 text-[8px] font-semibold text-ink"
                            style={{ background: row.c }}
                          >
                            {row.g}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hinge + base */}
        <div className="mx-auto h-1.5 w-[112%] -translate-x-[5.5%] rounded-b-xl bg-gradient-to-b from-[#1c1c1c] to-[#0d0d0d]" />
        <div className="mx-auto h-1 w-1/3 rounded-b-lg bg-[#0a0a0a]" />
      </div>
    </div>
  );
}
