import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-soft)" }} />
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary/20 blur-3xl -z-10" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-secondary/30 blur-3xl -z-10" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur-md border border-border px-3 py-1 text-xs font-medium text-primary">
              <ShieldCheck className="h-3.5 w-3.5" /> Trusted by 10,000+ patients
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
              Move better.<br />
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-hero)" }}>
                Live stronger.
              </span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-lg">
              Evidence-based physiotherapy delivered by specialists who care. From sports injuries to post-surgery rehab — we build the fastest, safest path back to you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/appointment"><Button size="lg" className="gap-2">Book Appointment <ArrowRight className="h-4 w-4" /></Button></Link>
              <Link to="/services"><Button size="lg" variant="outline">Explore services</Button></Link>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (<Star key={i} className="h-4 w-4 fill-primary text-primary" />))}
                <span className="ml-2 font-semibold text-foreground">4.9</span>
              </div>
              <span>from 2,300+ verified reviews</span>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden" style={{ boxShadow: "var(--shadow-elegant)" }}>
              <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80" alt="Physiotherapist working with a patient" className="h-full w-full object-cover" />
            </div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-4 shadow-xl border border-border max-w-[220px]">
              <p className="text-xs text-muted-foreground">Recovery rate</p>
              <p className="text-2xl font-bold text-primary">92%</p>
              <p className="text-xs text-muted-foreground mt-1">Patients report full return to activity.</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}