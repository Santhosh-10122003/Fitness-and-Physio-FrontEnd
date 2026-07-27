import { createFileRoute } from "@tanstack/react-router";
import { Therapists } from "@/components/home/Therapists";

export const Route = createFileRoute("/doctors")({
  head: () => ({
    meta: [
      { title: "Our Therapists — Carve fitness & Physio" },
      { name: "description", content: "Meet the specialist physiotherapists who lead patient care at Carve fitness & Physio." },
      { property: "og:title", content: "Our Therapists — Carve fitness & Physio" },
      { property: "og:description", content: "Meet the specialist physiotherapists who lead patient care at Carve fitness & Physio." },
    ],
  }),
  component: DoctorsPage,
});

function DoctorsPage() {
  return (
    <>
      <section className="py-16 bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Our therapists</h1>
          <p className="mt-4 text-muted-foreground">Specialist clinicians with the training and experience to match your condition.</p>
        </div>
      </section>
      <Therapists />
    </>
  );
}