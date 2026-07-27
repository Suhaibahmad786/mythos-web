import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CTASection() {
  return (
    <section id="journal" className="mx-auto w-full max-w-6xl px-5 py-14 md:px-8 md:py-16">
      <Card className="animate-section-fade bg-mythos-bg-tertiary p-6 [animation-delay:60ms] md:p-10">
        <SectionHeading
          eyebrow="Personal Journey"
          title="Keep a living journal of what each myth means to you"
          description="Capture notes, reflections, and evolving interpretations as you move through guided paths and timelines. Build your own archive of thought, not just a reading list."
          withDividers
        />
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="#download">Download the App</Button>
          <Button href="#guided" variant="ghost">
            Explore Learning Paths
          </Button>
        </div>
      </Card>
    </section>
  );
}
