import { NAV_LINKS, SITE_COPY } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-mythos-border-primary bg-mythos-bg-primary/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-3 md:px-8">
        <a href="#" className="font-heading text-app-26 tracking-app-20 text-mythos-accent-gold">
          Mythos
        </a>
        <nav aria-label="Primary navigation" className="hidden items-center gap-5 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-app-14 tracking-app-06 text-mythos-text-secondary transition-colors hover:text-mythos-accent-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-card border border-mythos-border-primary bg-mythos-bg-tertiary text-mythos-text-secondary">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <circle cx="11" cy="11" r="6.5" />
              <path d="M16 16l5 5" strokeLinecap="round" />
            </svg>
          </span>
          <Button href="#download" variant="ghost">
            {SITE_COPY.secondaryCta}
          </Button>
        </div>
      </div>
    </header>
  );
}
