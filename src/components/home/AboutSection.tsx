import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function AboutSection() {
  const points = [
    "One-on-one sessions with your dedicated therapist",
    "Personalised recovery plans built from evidence",
    "State-of-the-art equipment and modalities",
    "Direct billing with major insurance providers",
  ];
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <img src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80" alt="Clinic team" className="rounded-3xl shadow-lg w-full object-cover aspect-[4/3]" />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">About Carve fitness & Physio</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">A clinic built around your recovery</h2>
          <p className="mt-4 text-muted-foreground">
            For over 15 years, our team has helped patients get back to what they love — faster, stronger, and with lasting results. We combine manual expertise, modern technology, and genuine care in every session.
          </p>
          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm">{p}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}