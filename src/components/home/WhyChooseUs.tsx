import { motion } from "framer-motion";
import { Award, Clock, HeartHandshake, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

const items = [
  { icon: Award, title: "Specialist therapists", desc: "Every therapist is board-certified with sub-speciality training." },
  { icon: Sparkles, title: "Evidence-based care", desc: "Treatment plans rooted in the latest clinical research." },
  { icon: Clock, title: "Fast appointments", desc: "Same-week bookings and flexible evening hours." },
  { icon: HeartHandshake, title: "Patient-first", desc: "Real conversations, real listening, real outcomes." },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Why choose us" title="Care you can feel the difference in" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="rounded-2xl bg-card border border-border p-6 hover:-translate-y-1 transition-transform" style={{ boxShadow: "var(--shadow-card)" }}>
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}