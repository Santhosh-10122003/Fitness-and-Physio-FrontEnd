import { createFileRoute } from "@tanstack/react-router";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { CTASection } from "@/components/home/CTASection";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Physiotherapy Services — Carve fitness & Physio" },
      { name: "description", content: "Twelve specialised physiotherapy services from sports injury rehab to pediatric care." },
      { property: "og:title", content: "Physiotherapy Services — Carve fitness & Physio" },
      { property: "og:description", content: "Twelve specialised physiotherapy services from sports injury rehab to pediatric care." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="py-16 bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Our services</h1>
          <p className="mt-4 text-muted-foreground">
            Every service is delivered by a specialist therapist with focused training in that area.
          </p>
        </div>
      </section>
      <ServicesGrid />
      <CTASection />
    </>
  );
}