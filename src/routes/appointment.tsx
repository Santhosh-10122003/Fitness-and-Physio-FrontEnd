import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { services, therapists } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { CalendarCheck2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/appointment")({
  head: () => ({
    meta: [
      { title: "Book an Appointment — Carve Fitness" },
      { name: "description", content: "Book your physiotherapy session with a specialist therapist in minutes." },
      { property: "og:title", content: "Book an Appointment — Carve Fitness" },
      { property: "og:description", content: "Book your physiotherapy session with a specialist therapist in minutes." },
    ],
  }),
  component: AppointmentPage,
});

const timeSlots = ["09:00","10:00","11:00","12:00","14:00","15:00","16:00","17:00"];

function AppointmentPage() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "", age: "", gender: "Female", mobile: "", email: "",
    service: services[0].id, therapist: therapists[0].id,
    date: "", time: "", symptoms: "", notes: "",
  });
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.mobile || !form.date || !form.time) {
      toast.error("Please fill all required fields.");
      return;
    }
    setOpen(true);
  };

  const service = services.find((s) => s.id === form.service);
  const therapist = therapists.find((t) => t.id === form.therapist);

  return (
    <section className="py-16">
      <div className="mx-auto max-w-5xl px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Book your appointment</h1>
          <p className="mt-3 text-muted-foreground">One form. Less than a minute. Confirmation instantly.</p>
        </div>

        <motion.form onSubmit={submit} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="rounded-3xl bg-card border border-border p-6 md:p-8 space-y-6" style={{ boxShadow: "var(--shadow-card)" }}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label>Full name*</Label><Input className="mt-1" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Jane Doe" /></div>
              <div><Label>Age</Label><Input className="mt-1" type="number" value={form.age} onChange={(e) => set("age", e.target.value)} placeholder="32" /></div>
            </div>
            <div>
              <Label>Gender</Label>
              <RadioGroup value={form.gender} onValueChange={(v) => set("gender", v)} className="mt-2 flex gap-4">
                {["Female","Male","Other"].map((g) => (
                  <label key={g} className="flex items-center gap-2 cursor-pointer"><RadioGroupItem value={g} id={g} /> <span className="text-sm">{g}</span></label>
                ))}
              </RadioGroup>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label>Mobile*</Label><Input className="mt-1" value={form.mobile} onChange={(e) => set("mobile", e.target.value)} placeholder="+1 617 555 0142" /></div>
              <div><Label>Email</Label><Input className="mt-1" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" /></div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Treatment</Label>
                <Select value={form.service} onValueChange={(v) => set("service", v)}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>{services.map((s) => (<SelectItem key={s.id} value={s.id}>{s.title}</SelectItem>))}</SelectContent>
                </Select>
              </div>
              <div>
                <Label>Therapist</Label>
                <Select value={form.therapist} onValueChange={(v) => set("therapist", v)}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>{therapists.map((t) => (<SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>))}</SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label>Preferred date*</Label><Input className="mt-1" type="date" value={form.date} onChange={(e) => set("date", e.target.value)} /></div>
              <div>
                <Label>Preferred time*</Label>
                <div className="mt-2 grid grid-cols-4 gap-2">
                  {timeSlots.map((t) => (
                    <button type="button" key={t} onClick={() => set("time", t)} className={`text-sm rounded-md border px-2 py-2 transition-colors ${form.time === t ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary/50"}`}>{t}</button>
                  ))}
                </div>
              </div>
            </div>
            <div><Label>Symptoms</Label><Textarea className="mt-1" value={form.symptoms} onChange={(e) => set("symptoms", e.target.value)} placeholder="Describe your pain, when it started, and what makes it worse." rows={3} /></div>
            <div><Label>Additional notes</Label><Textarea className="mt-1" value={form.notes} onChange={(e) => set("notes", e.target.value)} rows={2} /></div>

            <Button type="submit" size="lg" className="w-full gap-2"><CalendarCheck2 className="h-4 w-4" /> Confirm booking</Button>
          </div>

          <aside className="rounded-3xl bg-primary/5 border border-primary/20 p-6 h-fit sticky top-24">
            <h3 className="font-semibold text-lg">Booking summary</h3>
            <div className="mt-4 space-y-3 text-sm">
              <Row label="Service" value={service?.title ?? "—"} />
              <Row label="Therapist" value={therapist?.name ?? "—"} />
              <Row label="Duration" value={service?.duration ?? "—"} />
              <Row label="Date" value={form.date || "—"} />
              <Row label="Time" value={form.time || "—"} />
              <hr className="border-primary/20" />
              <div className="flex justify-between font-semibold text-base"><span>Total</span><span>${service?.price ?? 0}</span></div>
            </div>
          </aside>
        </motion.form>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-primary/10 text-primary mb-2">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <DialogHeader><DialogTitle className="text-center">Appointment confirmed</DialogTitle></DialogHeader>
            <DialogDescription className="text-center">
              We've booked <b>{service?.title}</b> with <b>{therapist?.name}</b> on <b>{form.date}</b> at <b>{form.time}</b>. A confirmation has been sent to {form.email || "your phone"}.
            </DialogDescription>
            <Button className="mt-4" onClick={() => setOpen(false)}>Great, thanks</Button>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between gap-2"><span className="text-muted-foreground">{label}</span><span className="font-medium text-right">{value}</span></div>;
}