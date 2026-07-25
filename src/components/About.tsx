import { Reveal } from '@/components/Reveal';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/Section';
import { Sparkles, Code2, Layers } from 'lucide-react';

const principles = [
  {
    icon: Code2,
    title: 'Clean, maintainable code',
    body: 'I treat code as a craft — readable, well-typed, and built to last past the first release.',
  },
  {
    icon: Layers,
    title: 'End-to-end ownership',
    body: 'From database schema to the final pixel, I own the full stack and the details in between.',
  },
  {
    icon: Sparkles,
    title: 'Taste over trends',
    body: 'I aim for interfaces that feel timeless — polished, restrained, and considered.',
  },
];

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About"
        title="A software engineer who treats the web as a craft."
        description="I'm Akanni — a full stack developer driven by curiosity and a quiet obsession with detail. I build web applications that feel considered from the database to the last pixel."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Portrait placeholder */}
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-base-surface">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent" />
            <div
              className="absolute inset-0 bg-grid-faint opacity-30"
              style={{ backgroundSize: '32px 32px' }}
            />
            {/* Monogram mark */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-line bg-white/[0.03] font-mono text-5xl font-medium text-accent backdrop-blur-sm">
                Ω
              </div>
              <div className="text-center">
                <div className="text-sm font-semibold text-ink">Akanni A. Oluwaseyi</div>
                <div className="mt-1 text-xs text-ink-secondary">OmegaX · Full Stack Developer</div>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-base-surface to-transparent" />
          </div>
          {/* Floating credential chip */}
          <div className="absolute -bottom-5 -right-3 hidden rounded-2xl border border-line bg-base-raised/90 px-4 py-3 shadow-soft backdrop-blur-md sm:block">
            <div className="text-xs text-ink-muted">Based in</div>
            <div className="text-sm font-semibold text-ink">Nigeria · Remote</div>
          </div>
        </Reveal>

        {/* Narrative */}
        <Reveal delay={120} className="flex flex-col justify-center">
          <div className="space-y-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
            <p>
              My path into software started with simple curiosity — taking things apart to
              understand how they worked, then rebuilding them a little better each time.
              That habit never left. Today it shows up as an attention to the small things:
              the timing of a transition, the clarity of an error message, the structure of
              a query.
            </p>
            <p>
              I build full stack web applications end-to-end — designing the data model,
              shaping the APIs, and crafting the interface until the whole product feels
              effortless. I care about performance and accessibility as much as aesthetics,
              because a polished product that's slow or unusable isn't actually polished.
            </p>
            <p>
              Continuous learning is the foundation. I'm always refining fundamentals while
              exploring what's next — edge runtimes, typed end-to-end architectures, and
              performance engineering. The goal is simple: ship software that businesses
              trust and people genuinely enjoy using.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal
                key={p.title}
                delay={200 + i * 90}
                className="rounded-2xl border border-line bg-white/[0.02] p-4"
              >
                <p.icon className="text-accent" size={20} strokeWidth={1.75} />
                <h3 className="mt-3 text-sm font-semibold text-ink">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
