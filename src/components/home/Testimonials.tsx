import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonials } from "@/data/mockData";
import { SectionHeading } from "@/components/common/SectionHeading";

export function Testimonials() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Patient stories" title="Real recoveries, real people" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 6).map((t, i) => (
            <motion.div key={t.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.08 }} className="rounded-2xl bg-card border border-border p-6" style={{ boxShadow: "var(--shadow-card)" }}>
              <div className="flex items-center gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (<Star key={i} className="h-4 w-4 fill-primary text-primary" />))}
              </div>
              <p className="mt-4 text-sm">"{t.text}"</p>
              <div className="mt-5 flex items-center gap-3">
                <img src={t.photo} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}