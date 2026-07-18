import { createFileRoute, Link } from "@tanstack/react-router";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { HeartPulse } from "lucide-react";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Register — Carve Fitness" }, { name: "robots", content: "noindex" }] }),
  component: RegisterPage,
});

function RegisterPage() {
  return (
    <section className="py-20 grid place-items-center">
      <form onSubmit={(e) => { e.preventDefault(); toast.success("Account created!"); }} className="w-full max-w-md rounded-3xl border border-border bg-card p-8" style={{ boxShadow: "var(--shadow-elegant)" }}>
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground mx-auto"><HeartPulse className="h-6 w-6" /></div>
        <h1 className="mt-4 text-2xl font-bold text-center">Create your account</h1>
        <p className="text-sm text-muted-foreground text-center mt-1">Book, track and manage your recovery in one place.</p>
        <div className="mt-6 space-y-4">
          <div><Label>Full name</Label><Input required className="mt-1" /></div>
          <div><Label>Email</Label><Input type="email" required className="mt-1" /></div>
          <div><Label>Password</Label><Input type="password" required className="mt-1" /></div>
          <Button type="submit" className="w-full" size="lg">Create account</Button>
        </div>
        <p className="mt-6 text-sm text-center text-muted-foreground">Already have an account? <Link to="/login" className="text-primary font-medium">Log in</Link></p>
      </form>
    </section>
  );
}