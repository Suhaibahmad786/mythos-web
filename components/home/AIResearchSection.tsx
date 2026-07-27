import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { SITE_COPY } from "@/lib/constants";

const researchPoints = [
  "Trace interpretations back to cited traditions and texts.",
  "Compare related deities, epithets, and symbolic lineages.",
  "Receive connected insights when backend services are available.",
];

export function AIResearchSection() {
  return (
    <section id="research" className="border-y border-mythos-border-primary bg-mythos-bg-secondary/70">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-14 md:grid-cols-[1fr_1.1fr] md:px-8 md:py-16">
        <SectionHeading
          eyebrow="Source-Aware Research"
          title="AI assistance, grounded in context"
          description={SITE_COPY.aiDescription}
          withDividers
        />
        <Card className="animate-section-fade bg-mythos-bg-tertiary [animation-delay:60ms]">
          <p className="text-app-13 font-semibold tracking-app-12 uppercase text-mythos-accent-gold">
            Research Lens
          </p>
          <ul className="mt-5 space-y-4">
            {researchPoints.map((point) => (
              <li key={point} className="flex items-start gap-3 text-app-14 leading-app-22 text-mythos-text-secondary">
                <span className="mt-1 h-2 w-2 rounded-full bg-mythos-accent-gold" aria-hidden />
                {point}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </section>
  );
}
