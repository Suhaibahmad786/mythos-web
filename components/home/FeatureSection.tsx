import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

type FeatureItem = {
  title: string;
  description: string;
  accent?: string;
};

type FeatureSectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  features: FeatureItem[];
};

function FeatureIcon({ accentClass }: { accentClass?: string }) {
  return (
    <div
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-mythos-border-primary bg-mythos-bg-tertiary ${accentClass ?? "text-mythos-accent-gold"}`}
      aria-hidden
    >
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.4">
        <path d="M12 3v18M3 12h18" />
        <path d="M6.6 6.6l10.8 10.8M17.4 6.6L6.6 17.4" opacity="0.4" />
      </svg>
    </div>
  );
}

export function FeatureSection({
  id,
  eyebrow,
  title,
  description,
  features,
}: FeatureSectionProps) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-5 py-14 md:px-8 md:py-16">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} withDividers />
      <div className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => (
          <Card
            key={feature.title}
            as="article"
            style={{ animationDelay: `${index * 60}ms` } as CSSProperties}
            className="animate-section-fade bg-mythos-bg-secondary"
          >
            <FeatureIcon accentClass={feature.accent} />
            <h3 className="mt-5 font-heading text-app-24 text-mythos-text-primary">{feature.title}</h3>
            <p className="mt-3 text-app-14 leading-app-22 text-mythos-text-secondary">{feature.description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
