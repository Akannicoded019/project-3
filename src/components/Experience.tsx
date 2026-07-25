import { Briefcase } from 'lucide-react';
import { experience } from '@/data/content';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/Section';
import { Reveal } from '@/components/Reveal';

export function Experience() {
  return (
    <Section id="experience" className="border-t border-line/60">
      <SectionHeading
        eyebrow="Experience"
        title="A track record of building and shipping."
        description="The roles and engagements that shaped how I build — and the principles I picked up along the way."
      />

      <div className="mt-16 max-w-3xl">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-line via-line to-transparent sm:left-[11px]" />

          <div className="space-y-12">
            {experience.map((item, index) => (
              <Reveal key={item.id} delay={index * 80}>
                <div className="relative pl-8 sm:pl-12">
                  {/* Node */}
                  <div className="absolute left-0 top-1 flex h-4 w-4 items-center justify-center rounded-full border border-line bg-base-bg sm:h-6 sm:w-6">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent sm:h-2 sm:w-2" />
                  </div>

                  <div className="group rounded-2xl border border-line bg-white/[0.02] p-5 transition-all duration-300 ease-smooth hover:border-white/15 hover:bg-white/[0.035] sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold tracking-tight text-ink">
                        {item.role}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-ink-secondary">
                        <Briefcase size={12} strokeWidth={1.75} />
                        {item.period}
                      </span>
                    </div>
                    <div className="mt-1 text-sm font-medium text-accent">{item.org}</div>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-sm text-ink-secondary"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ink-muted" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
