import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-10 md:p-16 text-center overflow-hidden relative" style={{ background: "var(--gradient-hero)", boxShadow: "var(--shadow-elegant)" }}>
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_20%,white,transparent_40%)]" />
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground relative">Ready to move without pain?</h2>
          <p className="mt-3 text-primary-foreground/90 max-w-xl mx-auto relative">
            Book your first assessment today. Most patients feel a difference from session one.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 relative">
            <Link to="/appointment"><Button size="lg" variant="secondary" className="gap-2">Book Appointment <ArrowRight className="h-4 w-4" /></Button></Link>
            <Link to="/contact"><Button size="lg" variant="outline" className="bg-transparent border-white text-primary-foreground hover:bg-white hover:text-primary">Contact us</Button></Link>
          </div>
        </div>
      </div>
    </section>
  );
}