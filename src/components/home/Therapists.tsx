import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { therapists} from "@/data/mockData";
import type { Therapist } from "../../lib/auth";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { therapistData } from "@/lib/auth";


export function Therapists({ limit }: { limit?: number }) {
  const [therapists, setTherapists] = useState<Therapist[]>([]);
useEffect(() => {
  const fetchTherapists = async () => {
    try {
      const data:Therapist[] = await therapistData();
      console.log(data)
      setTherapists(data);
    } catch (error) {
      console.error("Error fetching therapists:", error);
    }
  };

  fetchTherapists();
}, []);
  return (
    <section className="py-20 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Meet the team" title="Therapists who treat you like family" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {therapists.map((t, i) => (
            <motion.div key={t.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.08 }} className="rounded-2xl bg-card border border-border overflow-hidden hover:-translate-y-1 transition-transform" style={{ boxShadow: "var(--shadow-card)" }}>
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img src={""} alt={t.firstName} className="h-full w-full object-cover" />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-semibold truncate">{t.firstName}</h3>
                    <p className="text-xs text-muted-foreground">{t.qualification}</p>
                  </div>
                  <span className="flex items-center gap-1 text-sm font-medium shrink-0">
                    <Star className="h-4 w-4 fill-primary text-primary" /> {t.rating}
                  </span>
                </div>
                <p className="mt-3 text-sm"><span className="text-muted-foreground">Specialty:</span> {t.specialization}</p>
                <p className="mt-1 text-sm"><span className="text-muted-foreground">Experience:</span> {t.experience} years</p>
                {/* <div className="mt-3 flex flex-wrap gap-1">
                  {t.availableDays.map((d) => (
                    <span key={d} className="text-xs bg-primary/10 text-primary rounded-full px-2 py-0.5">{d}</span>
                  ))}
                </div> */}
                <div className="mt-5 flex gap-2">
                  <Link to="/doctors/$id" params={{ id: t.id }} className="flex-1">
                    <Button variant="outline" className="w-full" size="sm">Profile</Button>
                  </Link>
                  <Link to="/appointment" className="flex-1">
                    <Button className="w-full" size="sm">Book</Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}    
 