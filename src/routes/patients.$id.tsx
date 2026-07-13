import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { patients, therapists, appointments } from "@/data/mockData";
import { ArrowLeft, Activity } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/patients/$id")({
  loader: ({ params }) => {
    const patient = patients.find((p) => p.id === params.id);
    if (!patient) throw notFound();
    return { patient };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.patient.name} — Patient` : "Patient" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: PatientDetail,
  notFoundComponent: () => (
    <div className="py-24 text-center"><h1 className="text-2xl font-bold">Patient not found</h1><Link to="/dashboard" className="text-primary mt-4 inline-block">Back to dashboard</Link></div>
  ),
  errorComponent: ({ error }) => (<div className="py-24 text-center"><h1 className="text-2xl font-bold">Something went wrong</h1><p className="text-muted-foreground mt-2">{error.message}</p></div>),
});

function PatientDetail() {
  const { patient } = Route.useLoaderData();
  const therapist = therapists.find((t) => t.id === patient.therapistId);
  const appts = appointments.filter((a) => a.patientId === patient.id);

  return (
    <section className="py-12">
      <div className="mx-auto max-w-5xl px-4">
        <Link to="/dashboard" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6"><ArrowLeft className="h-4 w-4" /> Dashboard</Link>

        <div className="rounded-3xl bg-card border border-border p-6 md:p-8" style={{ boxShadow: "var(--shadow-card)" }}>
          <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
            <img src={patient.photo} alt={patient.name} className="h-24 w-24 rounded-2xl object-cover" />
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground font-mono">{patient.id}</p>
              <h1 className="text-2xl sm:text-3xl font-bold mt-1">{patient.name}</h1>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
                <span>{patient.age} yrs · {patient.gender}</span>
                <span>Blood: <span className="text-foreground font-medium">{patient.bloodGroup}</span></span>
                <span>Therapist: <span className="text-foreground font-medium">{therapist?.name}</span></span>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2"><Activity className="h-4 w-4 text-primary" /> Current condition</h3>
              <p className="text-sm text-muted-foreground">{patient.condition}</p>
              <h3 className="font-semibold mb-2 mt-6">Medical history</h3>
              <p className="text-sm text-muted-foreground">{patient.history}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Recovery progress</h3>
              <Progress value={patient.progress} />
              <p className="text-xs text-muted-foreground mt-1">{patient.progress}% toward recovery goal</p>
              <h3 className="font-semibold mt-6 mb-2">Prescribed exercises</h3>
              <ul className="space-y-1 text-sm">
                {patient.exercises.map((e: string) => (<li key={e} className="flex gap-2"><span className="text-primary">•</span>{e}</li>))}
              </ul>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="font-semibold mb-3">Session history</h3>
            <div className="space-y-2">
              {patient.sessions.map((s: { date: string; note: string }, i: number) => (
                <div key={i} className="rounded-xl border border-border p-3 text-sm flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                  <span className="font-mono text-xs text-muted-foreground w-24">{s.date}</span>
                  <span>{s.note}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-3">{appts.length} total appointments on record.</p>
          </div>
        </div>
      </div>
    </section>
  );
}