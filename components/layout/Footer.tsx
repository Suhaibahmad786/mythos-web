import { FOOTER_LINK_GROUPS, SITE_COPY } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-mythos-border-primary bg-mythos-bg-secondary">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.3fr_2fr] md:px-8">
        <div>
          <h2 className="font-heading text-app-26 text-mythos-text-primary">{SITE_COPY.name}</h2>
          <p className="mt-3 max-w-sm text-app-14 leading-app-22 text-mythos-text-secondary">
            A contemplative archive for mythology study, historical context, and personal reflection.
          </p>
          <p className="mt-6 text-app-12 tracking-app-20 uppercase text-mythos-text-tertiary" id="download">
            App Store Availability
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <span className="rounded-xl border border-mythos-border-primary bg-mythos-bg-tertiary px-4 py-2 text-app-12 text-mythos-text-secondary">
              App Store
            </span>
            <span className="rounded-xl border border-mythos-border-primary bg-mythos-bg-tertiary px-4 py-2 text-app-12 text-mythos-text-secondary">
              Google Play
            </span>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {FOOTER_LINK_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="text-app-13 font-semibold tracking-app-12 uppercase text-mythos-text-primary">
                {group.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-app-14 text-mythos-text-secondary transition-colors hover:text-mythos-accent-gold"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="pb-12 text-center">
        <span className="mx-auto mb-4 block h-[5px] w-[5px] rotate-45 rounded-[1px] bg-mythos-accent-gold/50" aria-hidden />
        <p className="mx-auto max-w-xl px-6 font-heading text-app-13 italic leading-app-22 text-mythos-text-tertiary">
          Every civilization leaves its questions in story form.
        </p>
      </div>
    </footer>
  );
}
