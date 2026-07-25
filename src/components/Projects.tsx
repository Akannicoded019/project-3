import { ArrowUpRight, Github, Check } from 'lucide-react';
import { projects, type Project } from '@/data/content';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/Section';
import { Reveal } from '@/components/Reveal';

export function Projects() {
  return (
    <Section id="projects" className="border-t border-line/60">
      <SectionHeading
        eyebrow="Featured Projects"
        title="Selected work, built end-to-end."
        description="A few products I've designed and shipped — each one solved a real problem and refined my approach to building for the web."
      />

      <div className="mt-16 flex flex-col gap-24 lg:gap-32">
        {projects.map((project, index) => (
          <ProjectRow key={project.id} project={project} index={index} />
        ))}
      </div>
    </Section>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1;

  return (
    <Reveal>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Preview */}
        <div className={reversed ? 'lg:order-2' : ''}>
          <ProjectPreview project={project} />
        </div>

        {/* Content */}
        <div className={reversed ? 'lg:order-1' : ''}>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-ink-muted">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="h-px w-8 bg-line" />
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              {project.preview.label}
            </span>
          </div>

          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {project.name}
          </h3>
          <p className="mt-2 text-base text-ink-secondary">{project.tagline}</p>

          <p className="mt-5 text-pretty text-sm leading-relaxed text-ink-secondary sm:text-base">
            {project.overview}
          </p>

          <div className="mt-6 rounded-2xl border border-line bg-white/[0.02] p-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              The problem
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{project.problem}</p>
          </div>

          <div className="mt-6">
            <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Key features
            </div>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-ink-secondary">
                  <Check size={15} className="mt-0.5 shrink-0 text-accent" strokeWidth={2.5} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost group"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group"
            >
              Live Demo
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function ProjectPreview({ project }: { project: Project }) {
  const { preview, theme } = project;
  const accent = preview.accent;
  const soft = preview.soft;

  return (
    <div className="group relative">
      <div
        className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: soft }}
      />
      <div className="overflow-hidden rounded-2xl border border-line bg-base-surface p-2 shadow-card transition-all duration-500 ease-smooth group-hover:-translate-y-1 group-hover:shadow-lift">
        <div className="overflow-hidden rounded-xl border border-line bg-base-bg">
          {/* Browser chrome */}
          <div className="flex items-center gap-2 border-b border-line bg-base-surface px-3 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/80" />
            <div className="ml-3 flex-1 truncate rounded-md bg-white/[0.04] px-2.5 py-1 text-[10px] font-mono text-ink-muted">
              {project.id}.omegax.dev
            </div>
          </div>

          {/* Project-specific preview */}
          <div className="aspect-[16/11] p-5" style={{ background: `linear-gradient(160deg, ${soft}, transparent 70%)` }}>
            {theme === 'rose' && <FashionPreview accent={accent} soft={soft} data={preview} />}
            {theme === 'emerald' && <SportsPreview accent={accent} soft={soft} data={preview} />}
            {theme === 'amber' && <RestaurantPreview accent={accent} soft={soft} data={preview} />}
            {theme === 'indigo' && <StudentPreview accent={accent} soft={soft} data={preview} />}
          </div>
        </div>
      </div>
    </div>
  );
}

type PreviewData = Project['preview'];

function FashionPreview({ accent, data }: { accent: string; soft: string; data: PreviewData }) {
  return (
    <div className="flex h-full gap-3">
      <div className="flex w-1/3 flex-col justify-between rounded-lg border border-line bg-white/[0.02] p-3">
        <div>
          <div className="text-[9px] uppercase tracking-wider text-ink-muted">Collection</div>
          <div className="mt-1 text-sm font-semibold text-ink">{data.title}</div>
        </div>
        <div className="space-y-1.5">
          {['New In', 'Dresses', 'Outerwear', 'Accessories'].map((c, i) => (
            <div key={c} className={`rounded-md px-2 py-1.5 text-[10px] ${i === 0 ? 'text-ink' : 'text-ink-muted'}`} style={i === 0 ? { background: `${accent}22`, color: accent } : {}}>
              {c}
            </div>
          ))}
        </div>
      </div>
      <div className="grid flex-1 grid-cols-2 gap-2.5">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="group/card relative overflow-hidden rounded-lg border border-line bg-gradient-to-br from-white/[0.04] to-transparent">
            <div className="flex h-full flex-col justify-between p-2.5">
              <div className="h-10 rounded-md" style={{ background: `linear-gradient(135deg, ${accent}${i % 2 ? '33' : '22'}, transparent)` }} />
              <div>
                <div className="h-1.5 w-12 rounded bg-white/20" />
                <div className="mt-1 flex items-center justify-between">
                  <div className="h-1.5 w-8 rounded bg-white/10" />
                  <div className="text-[8px] font-semibold" style={{ color: accent }}>${(i * 49 + 79).toFixed(0)}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SportsPreview({ accent, data }: { accent: string; soft: string; data: PreviewData }) {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between rounded-lg border border-line bg-white/[0.02] px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="flex h-1.5 w-1.5 animate-pulse-soft rounded-full" style={{ background: accent }} />
          <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: accent }}>Live</span>
          <span className="text-[10px] text-ink-muted">{data.title}</span>
        </div>
        <div className="font-mono text-sm font-semibold text-ink">{data.metric}</div>
      </div>
      <div className="grid flex-1 grid-cols-2 gap-2.5">
        {[
          { h: 'Home', o: '1.84', s: '+0.12' },
          { h: 'Draw', o: '3.40', s: '-0.08' },
          { h: 'Away', o: '2.10', s: '+0.04' },
          { h: 'Over 2.5', o: '1.95', s: '-0.15' },
        ].map((row) => (
          <div key={row.h} className="rounded-lg border border-line bg-white/[0.02] p-2.5 transition-colors hover:border-white/15">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-ink-secondary">{row.h}</span>
              <span className="text-[8px] font-mono" style={{ color: row.s.startsWith('+') ? '#34D399' : '#F87171' }}>{row.s}</span>
            </div>
            <div className="mt-1 text-sm font-semibold text-ink">{row.o}</div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-lg px-3 py-2" style={{ background: `${accent}1a` }}>
        <span className="text-[10px] font-medium text-ink-secondary">Bet slip · 1 selection</span>
        <span className="text-[10px] font-semibold" style={{ color: accent }}>Potential $184.00</span>
      </div>
    </div>
  );
}

function RestaurantPreview({ accent, data }: { accent: string; soft: string; data: PreviewData }) {
  return (
    <div className="flex h-full gap-3">
      <div className="flex w-1/2 flex-col gap-2.5">
        <div className="rounded-lg border border-line bg-white/[0.02] p-3">
          <div className="text-[9px] uppercase tracking-wider text-ink-muted">Tonight</div>
          <div className="mt-1 text-sm font-semibold text-ink">{data.title}</div>
          <div className="mt-2 text-[10px] text-ink-secondary">Reserve a table in seconds.</div>
        </div>
        <div className="flex-1 rounded-lg border border-line bg-white/[0.02] p-3">
          <div className="text-[9px] uppercase tracking-wider text-ink-muted">Menu</div>
          <div className="mt-2 space-y-1.5">
            {['Truffle Risotto', 'Seared Salmon', 'Dark Chocolate'].map((dish) => (
              <div key={dish} className="flex items-center justify-between text-[10px]">
                <span className="text-ink-secondary">{dish}</span>
                <span style={{ color: accent }} className="font-mono">$ {dish.length}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="relative flex flex-1 items-center justify-center rounded-lg border border-line bg-white/[0.02] p-3" style={{ background: `radial-gradient(circle at 50% 60%, ${accent}1f, transparent 65%)` }}>
        <div className="absolute inset-0 flex items-center justify-center">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <div
              key={deg}
              className="absolute rounded-lg border border-line bg-base-surface/80"
              style={{
                width: '34px',
                height: '34px',
                transform: `rotate(${deg}deg) translateY(-44px)`,
                transformOrigin: 'center',
              }}
            />
          ))}
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-xs font-semibold" style={{ background: `${accent}33`, color: accent }}>
            {data.metric}
          </div>
        </div>
        <div className="absolute bottom-2 left-2 right-2 rounded-md bg-base-bg/80 px-2 py-1.5 text-center text-[9px] text-ink-secondary backdrop-blur-sm">
          6 tables available · {data.metricLabel}
        </div>
      </div>
    </div>
  );
}

function StudentPreview({ accent, data }: { accent: string; soft: string; data: PreviewData }) {
  return (
    <div className="flex h-full gap-3">
      <div className="hidden w-1/5 flex-col gap-1.5 sm:flex">
        <div className="mb-1 flex items-center gap-1.5">
          <div className="h-3 w-3 rounded" style={{ background: accent }} />
          <div className="h-1.5 w-10 rounded bg-white/15" />
        </div>
        {['Home', 'Courses', 'Grades', 'Calendar'].map((label, i) => (
          <div key={label} className={`rounded-md px-1.5 py-1.5 text-[9px] ${i === 0 ? '' : 'text-ink-muted'}`} style={i === 0 ? { background: `${accent}22`, color: accent } : {}}>
            {label}
          </div>
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <div>
            <div className="h-2.5 w-24 rounded bg-white/25" />
            <div className="mt-1.5 h-1.5 w-16 rounded bg-white/10" />
          </div>
          <div className="h-5 w-5 rounded-full bg-white/10" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { v: data.metric, l: data.metricLabel },
            { v: '5', l: 'Courses' },
            { v: '92%', l: 'Attendance' },
          ].map((s) => (
            <div key={s.l} className="rounded-lg border border-line bg-white/[0.02] p-2">
              <div className="text-[8px] text-ink-muted">{s.l}</div>
              <div className="mt-0.5 text-xs font-semibold text-ink">{s.v}</div>
              <div className="mt-1 h-0.5 w-full overflow-hidden rounded-full bg-white/5">
                <div className="h-full rounded-full" style={{ width: '72%', background: accent }} />
              </div>
            </div>
          ))}
        </div>
        <div className="flex-1 rounded-lg border border-line bg-white/[0.02] p-2.5">
          <div className="mb-1.5 h-1.5 w-20 rounded bg-white/20" />
          <div className="space-y-1.5">
            {[
              { n: 'Data Structures', g: 'A', c: 'rgba(52,211,153,0.2)' },
              { n: 'Web Engineering', g: 'A-', c: 'rgba(79,140,255,0.2)' },
              { n: 'Algorithms', g: 'B+', c: 'rgba(251,191,36,0.2)' },
            ].map((row) => (
              <div key={row.n} className="flex items-center gap-2 rounded-md bg-white/[0.02] px-2 py-1.5">
                <div className="h-1.5 w-1.5 rounded-full" style={{ background: row.c }} />
                <div className="flex-1 text-[9px] text-ink-secondary">{row.n}</div>
                <div className="rounded px-1.5 py-0.5 text-[8px] font-semibold text-ink" style={{ background: row.c }}>{row.g}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
