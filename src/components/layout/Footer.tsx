import { Link } from "@tanstack/react-router";
import { HeartPulse, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-bold text-lg">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">
                <HeartPulse className="h-5 w-5" />
              </div>
              Carve fitness & Physio
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Personalised training and physio recovery in Annur — posture-first coaching, custom diets, and progress you can see.
            </p>
            <div className="mt-4 flex gap-3 text-muted-foreground">
              <a href="#" aria-label="Facebook"><Facebook className="h-5 w-5 hover:text-primary" /></a>
              <a href="#" aria-label="Instagram"><Instagram className="h-5 w-5 hover:text-primary" /></a>
              <a href="#" aria-label="Twitter"><Twitter className="h-5 w-5 hover:text-primary" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Explore</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-primary">About us</Link></li>
              <li><Link to="/services" className="hover:text-primary">Services</Link></li>
              <li><Link to="/doctors" className="hover:text-primary">Therapists</Link></li>
              <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Patient</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/appointment" className="hover:text-primary">Book appointment</Link></li>
              <li><Link to="/dashboard" className="hover:text-primary">Patient dashboard</Link></li>
              <li><Link to="/login" className="hover:text-primary">Log in</Link></li>
              <li><Link to="/register" className="hover:text-primary">Register</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 mt-0.5" /> 5th building, 2AB, Angappa Muthaliyar Colony,<br/>Thennampalayam Road, Annur, TN 641653</li>
              <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 mt-0.5" /> 099523 79958</li>
              <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 mt-0.5" /> care@carvefitness.in</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-xs text-muted-foreground flex flex-col sm:flex-row justify-between gap-2">
          <p>© {new Date().getFullYear()} Carve fitness & Physio & Physio Recovery Centre. All rights reserved.</p>
          <p>Made with care for people in motion.</p>
        </div>
      </div>
    </footer>
  );
}