import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone, Clock, AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Carve Fitness" },
      { name: "description", content: "Visit our Boston clinic, call, email or book an emergency consultation." },
      { property: "og:title", content: "Contact Carve Fitness" },
      { property: "og:description", content: "Visit our Boston clinic, call, email or book an emergency consultation." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const items = [
    { icon: MapPin, label: "Address", value: "124 Elm Street, Suite 400, Boston, MA 02116" },
    { icon: Phone, label: "Phone", value: "+1 (617) 555-0142" },
    { icon: Mail, label: "Email", value: "care@movewell.clinic" },
    { icon: Clock, label: "Hours", value: "Mon–Sat 8am – 8pm · Sun closed" },
    { icon: AlertCircle, label: "Emergency", value: "+1 (617) 555-0911 (24/7)" },
  ];
  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Get in touch</h1>
          <p className="mt-3 text-muted-foreground">We reply within one business day.</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden border border-border aspect-video">
              <iframe title="Clinic location" className="w-full h-full" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=-71.075%2C42.348%2C-71.065%2C42.354&layer=mapnik" />
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
              {items.map((it) => (
                <div key={it.label} className="flex gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary shrink-0"><it.icon className="h-5 w-5" /></div>
                  <div><p className="text-xs text-muted-foreground">{it.label}</p><p className="text-sm font-medium">{it.value}</p></div>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); toast.success("Message sent — we'll be in touch."); setF({ name:"", email:"", message:"" }); }} className="rounded-2xl border border-border bg-card p-6 space-y-4" style={{ boxShadow: "var(--shadow-card)" }}>
            <div><Label>Name</Label><Input className="mt-1" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required /></div>
            <div><Label>Email</Label><Input className="mt-1" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required /></div>
            <div><Label>Message</Label><Textarea className="mt-1" rows={6} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} required /></div>
            <Button className="w-full" size="lg" type="submit">Send message</Button>
          </form>
        </div>
      </div>
    </section>
  );
}