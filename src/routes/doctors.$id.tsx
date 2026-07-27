import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { therapists, appointments } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Star, Calendar, Award, Clock } from "lucide-react";

export const Route = createFileRoute("/doctors/$id")({
  loader: ({ params }) => {
    const therapist = therapists.find((t) => t.id === params.id);
    if (!therapist) throw notFound();
    return { therapist };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.therapist.firstName} — Carve fitness & Physio` : "Therapist — Carve fitness & Physio" },
      { name: "description", content: loaderData?.therapist.bio ?? "Therapist profile." },
    ],
  }),
  component: DoctorDetail,
  notFoundComponent: () => (
    <div className="py-24 text-center">
      <h1 className="text-2xl font-bold">Therapist not found</h1>
      <Link to="/doctors" className="text-primary mt-4 inline-block">Back to therapists</Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="py-24 text-center"><h1 className="text-2xl font-bold">Something went wrong</h1><p className="text-muted-foreground mt-2">{error.message}</p></div>
  ),
});

function DoctorDetail() {
  const { therapist } = Route.useLoaderData();
  const sessions = appointments.filter((a) => a.therapistId === therapist.id).length;
  return (
    <section className="py-16">
      <div className="mx-auto max-w-5xl px-4">
        <Link to="/doctors" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4" /> All therapists
        </Link>
        <div className="grid gap-8 md:grid-cols-[300px_1fr]">
          <img src={""} alt={therapist.firstName} className="w-full rounded-3xl aspect-square object-cover" />
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{therapist.firstName}</h1>
            <p className="text-muted-foreground mt-1">{therapist.qualification}</p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
              <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-primary text-primary" /> {therapist.rating} rating</span>
              <span className="flex items-center gap-1"><Award className="h-4 w-4 text-primary" /> {therapist.experience} years</span>
              <span className="flex items-center gap-1"><Calendar className="h-4 w-4 text-primary" /> {sessions} sessions</span>
            </div>
            <p className="mt-6">{therapist.bio}</p>
            <div className="mt-6">
              <p className="text-sm font-semibold mb-2 flex items-center gap-2"><Clock className="h-4 w-4" /> Available</p>
              {/* <div className="flex flex-wrap gap-2">
                {therapist.availableDays.map((d: string) => (
                  <span key={d} className="text-sm bg-primary/10 text-primary rounded-full px-3 py-1">{d}</span>
                ))}
              </div> */}
            </div>
            <div className="mt-8"><Link to="/appointment"><Button size="lg">Book with {therapist.firstName.split(" ")[1]}</Button></Link></div>
          </div>
        </div>
      </div>
    </section>
  );
}