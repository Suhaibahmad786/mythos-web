import { AIResearchSection } from "@/components/home/AIResearchSection";
import { CTASection } from "@/components/home/CTASection";
import { FeatureSection } from "@/components/home/FeatureSection";
import { Hero } from "@/components/home/Hero";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { EXPLORE_FEATURES, GUIDED_FEATURES } from "@/lib/constants";

export default function Home() {
  return (
    <>
      <Header />
      <main className="animate-screen-fade bg-mythos-bg-primary">
        <Hero />
        <FeatureSection
          id="explore"
          eyebrow="Deep Exploration"
          title="Explore mythologies through layered context"
          description="From deities and epics to symbols and sacred geographies, Mythos Archive is designed to support careful reading instead of surface-level summaries."
          features={EXPLORE_FEATURES}
        />
        <FeatureSection
          id="guided"
          eyebrow="Structured Learning"
          title="Learn through guided paths and timeline perspective"
          description="Follow curated arcs that connect eras, regions, and traditions so each myth sits inside a wider historical narrative."
          features={GUIDED_FEATURES}
        />
        <AIResearchSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
