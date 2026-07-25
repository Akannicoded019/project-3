import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { site } from '@/data/content';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = site.nav
      .map((n) => document.querySelector(n.href))
      .filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-smooth ${
        scrolled
          ? 'border-b border-line bg-base-bg/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="container-content flex h-16 items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-ink"
          aria-label="Back to top"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-white/[0.04] font-mono text-xs text-accent transition-colors group-hover:border-accent/40">
            Ω
          </span>
          <span className="hidden sm:inline">OmegaX</span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {site.nav.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNav(item.href)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                active === item.href
                  ? 'text-ink'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="hidden md:block">
          <button onClick={() => handleNav('#contact')} className="btn-accent">
            Get in touch
          </button>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-line bg-base-bg/95 backdrop-blur-xl md:hidden">
          <div className="container-content flex flex-col py-4">
            {site.nav.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNav(item.href)}
                className="rounded-lg px-3 py-3 text-left text-sm font-medium text-ink-secondary hover:bg-white/[0.04] hover:text-ink"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('#contact')}
              className="btn-accent mt-3 w-full"
            >
              Get in touch
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
