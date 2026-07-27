import { createFileRoute } from "@tanstack/react-router";
import { AboutSection } from "@/components/home/AboutSection";
import { Stats } from "@/components/home/Stats";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Therapists } from "@/components/home/Therapists";
import { CTASection } from "@/components/home/CTASection";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Carve fitness & Physio — Our story and clinic" },
      { name: "description", content: "Meet the team, the mission and the methods behind Carve fitness & Physio physiotherapy." },
      { property: "og:title", content: "About Carve fitness & Physio" },
      { property: "og:description", content: "Meet the team, the mission and the methods behind Carve fitness & Physio physiotherapy." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="py-16 bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">About Carve fitness & Physio</h1>
          <p className="mt-4 text-muted-foreground">
            Fifteen years of helping people move without limits. Built by therapists, run for patients.
          </p>
        </div>
      </section>
      <AboutSection />
      <Stats />
      <WhyChooseUs />
      <Therapists limit={6} />
      <CTASection />
    </>
  );
}