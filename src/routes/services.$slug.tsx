import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { services } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Check } from "lucide-react";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.service.title} — Carve fitness & Physio` : "Service — Carve fitness & Physio" },
      { name: "description", content: loaderData?.service.short ?? "Physiotherapy service." },
    ],
  }),
  component: ServiceDetail,
  notFoundComponent: () => (
    <div className="py-24 text-center">
      <h1 className="text-2xl font-bold">Service not found</h1>
      <Link to="/services" className="text-primary mt-4 inline-block">Back to services</Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="py-24 text-center">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="text-muted-foreground mt-2">{error.message}</p>
    </div>
  ),
});

function ServiceDetail() {
  const { service } = Route.useLoaderData();
  const Icon = service.icon;
  return (
    <section className="py-16">
      <div className="mx-auto max-w-4xl px-4">
        <Link to="/services" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4" /> All services
        </Link>
        <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary text-primary-foreground">
            <Icon className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{service.title}</h1>
            <p className="text-muted-foreground mt-1">{service.short}</p>
          </div>
        </div>
        <p className="mt-8 text-lg">{service.description}</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-border p-5"><p className="text-xs text-muted-foreground">Duration</p><p className="text-xl font-semibold mt-1">{service.duration}</p></div>
          <div className="rounded-2xl border border-border p-5"><p className="text-xs text-muted-foreground">From</p><p className="text-xl font-semibold mt-1">${service.price}</p></div>
          <div className="rounded-2xl border border-border p-5"><p className="text-xs text-muted-foreground">Sessions</p><p className="text-xl font-semibold mt-1">4–8 typical</p></div>
        </div>
        <ul className="mt-8 space-y-2">
          {["Personalised assessment","Hands-on treatment","Home exercise program","Progress tracking"].map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm"><Check className="h-4 w-4 text-primary" /> {f}</li>
          ))}
        </ul>
        <div className="mt-10 flex gap-3">
          <Link to="/appointment"><Button size="lg">Book this service</Button></Link>
          <Link to="/doctors"><Button size="lg" variant="outline">See therapists</Button></Link>
        </div>
      </div>
    </section>
  );
}