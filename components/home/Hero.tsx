import { SITE_COPY } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function Hero() {
  return (
    <section className="border-b border-mythos-border-primary bg-mythos-bg-primary">
      <div className="mx-auto w-full max-w-6xl px-5 py-6 md:px-8 md:py-8">
        <Card className="relative min-h-[360px] overflow-hidden p-0 md:min-h-[420px]">
          <div
            className="absolute inset-0 bg-gradient-to-br from-mythos-gradient-egyptianStart via-mythos-gradient-defaultMid to-mythos-gradient-defaultEnd"
            aria-hidden
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.2),rgba(0,0,0,0.72))]" aria-hidden />
          <div className="relative flex h-full flex-col justify-end p-5 md:p-8">
            <p className="animate-section-fade text-app-12 font-semibold tracking-app-20 uppercase text-mythos-accent-gold [animation-delay:0ms]">
              Scholarly Mythic Archive
            </p>
            <h1 className="mt-3 animate-section-fade font-heading text-app-32 leading-tight text-mythos-text-primary [animation-delay:60ms] md:max-w-3xl md:text-app-40">
              {SITE_COPY.tagline}
            </h1>
            <p className="mt-3 animate-section-fade max-w-2xl text-app-16 leading-app-24 text-mythos-text-secondary [animation-delay:120ms] md:text-app-18 md:leading-app-28">
              {SITE_COPY.heroDescription}
            </p>
            <div className="mt-6 flex animate-section-fade flex-wrap gap-3 [animation-delay:180ms]">
              <Button href="#explore">{SITE_COPY.primaryCta}</Button>
              <Button href="#download" variant="ghost">
                {SITE_COPY.secondaryCta}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
