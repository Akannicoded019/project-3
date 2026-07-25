import { skillGroups } from '@/data/content';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/Section';
import { Reveal } from '@/components/Reveal';

export function Skills() {
  return (
    <Section id="skills" className="border-t border-line/60">
      <SectionHeading
        eyebrow="Skills"
        title="The tools I reach for, by category."
        description="A working set of technologies grouped by how I use them — from the interfaces I build to the systems I'm still learning."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, index) => (
          <Reveal key={group.category} delay={index * 80}>
            <div className="group h-full rounded-2xl border border-line bg-white/[0.02] p-5 transition-all duration-300 ease-smooth hover:border-white/15 hover:bg-white/[0.035]">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-ink">{group.category}</h3>
                <span className="font-mono text-[10px] text-ink-muted">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                {group.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-lg border border-line bg-base-raised/60 px-2.5 py-1 text-xs font-medium text-ink-secondary transition-colors duration-200 hover:border-accent/40 hover:text-ink"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
