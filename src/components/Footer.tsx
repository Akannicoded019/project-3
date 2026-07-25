import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { site } from '@/data/content';

export function Footer() {
  const year = new Date().getFullYear();

  const socials = [
    { icon: Github, href: site.github, label: 'GitHub' },
    { icon: Linkedin, href: site.linkedin, label: 'LinkedIn' },
    { icon: Mail, href: `mailto:${site.email}`, label: 'Email' },
  ];

  return (
    <footer className="relative border-t border-line">
      <div className="container-content py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-white/[0.04] font-mono text-xs text-accent">
                Ω
              </span>
              <span className="text-sm font-semibold text-ink">OmegaX</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
              {site.name} — {site.role}. Building polished web applications with clean code
              and thoughtful design.
            </p>
            <div className="mt-5 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-white/[0.02] text-ink-secondary transition-all duration-200 hover:border-accent/40 hover:text-ink"
                >
                  <s.icon size={16} strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Navigate
              </div>
              <ul className="mt-4 space-y-2.5">
                {site.nav.map((item) => (
                  <li key={item.href}>
                    <button
                      onClick={() => document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' })}
                      className="text-sm text-ink-secondary transition-colors hover:text-ink"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Contact
              </div>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a href={`mailto:${site.email}`} className="text-sm text-ink-secondary transition-colors hover:text-ink">
                    Email
                  </a>
                </li>
                <li>
                  <a href={`tel:${site.phone}`} className="text-sm text-ink-secondary transition-colors hover:text-ink">
                    Phone
                  </a>
                </li>
                <li>
                  <a href={`https://wa.me/234${site.whatsapp.replace(/^0/, '')}`} target="_blank" rel="noopener noreferrer" className="text-sm text-ink-secondary transition-colors hover:text-ink">
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Elsewhere
              </div>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a href={site.github} target="_blank" rel="noopener noreferrer" className="text-sm text-ink-secondary transition-colors hover:text-ink">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-ink-secondary transition-colors hover:text-ink">
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
          <p className="text-xs text-ink-muted">
            © {year} {site.name}. Crafted with care.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-2 text-xs text-ink-muted transition-colors hover:text-ink"
          >
            Back to top
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line transition-all group-hover:-translate-y-0.5 group-hover:border-accent/40">
              <ArrowUp size={13} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
