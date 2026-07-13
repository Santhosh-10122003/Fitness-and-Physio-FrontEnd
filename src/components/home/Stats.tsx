import { motion } from "framer-motion";

const stats = [
  { value: "10K+", label: "Patients treated" },
  { value: "25+", label: "Expert therapists" },
  { value: "15+", label: "Years of care" },
  { value: "92%", label: "Recovery rate" },
];

export function Stats() {
  return (
    <section className="border-y border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="text-center">
            <p className="text-3xl sm:text-4xl font-bold text-primary">{s.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}