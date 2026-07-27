import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone, Clock, AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { contactUs } from "@/lib/auth";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Carve fitness & Physio" },
      { name: "description", content: "Visit our Annur centre, call, email or book a recovery consultation." },
      { property: "og:title", content: "Contact Carve fitness & Physio" },
      { property: "og:description", content: "Visit our Annur centre, call, email or book a recovery consultation." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const items = [
    { icon: MapPin, label: "Address", value: "5th building, 2AB, Angappa Muthaliyar Colony, Thennampalayam Road, Annur, Tamil Nadu 641653" },
    { icon: Phone, label: "Phone", value: "099523 79958" },
    { icon: Mail, label: "Email", value: "care@carvefitness.in" },
    { icon: Clock, label: "Hours", value: "Opens daily 5:00 pm · Near Sree Vinayaga Cinemas road cut" },
    { icon: AlertCircle, label: "Recovery hotline", value: "099523 79958 (call to confirm)" },
  ];

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  try {
    console.log("HIIIII");

    await contactUs({
      name: f.name,
      email: f.email,
      message: f.message,
    });

    toast.success("Message sent successfully");

    setF({
      name: "",
      email: "",
      message: "",
    });
  } catch (error) {
    console.error(error);
    toast.error("Unable to send message");
  }
};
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
              <iframe title="Centre location" className="w-full h-full" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=77.100%2C11.230%2C77.115%2C11.242&layer=mapnik&marker=11.2360%2C77.1075" />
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

              <form
                onSubmit={submit}
                className="rounded-2xl border border-border bg-card p-6 space-y-4"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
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