import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { dashboardStats, weeklyChart, appointments, patients, therapists, services } from "@/data/mockData";
import { Users, CalendarDays, HeartPulse, DollarSign, TrendingUp, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from "recharts";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Clinic Dashboard — Carve fitness & Physio" },
      { name: "description", content: "Overview of patients, appointments, therapists and revenue." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const s = q.toLowerCase();
    return appointments.filter((a) => {
      const p = patients.find((x) => x.id === a.patientId);
      const t = therapists.find((x) => x.id === a.therapistId);
      return !s || p?.name.toLowerCase().includes(s) || t?.name.toLowerCase().includes(s) || a.id.toLowerCase().includes(s);
    });
  }, [q]);

  const cards = [
    { label: "Total patients", value: dashboardStats.totalPatients, icon: Users, tint: "bg-blue-500/10 text-blue-600" },
    { label: "Today's appts", value: dashboardStats.todayAppointments, icon: CalendarDays, tint: "bg-teal-500/10 text-teal-600" },
    { label: "Active therapists", value: dashboardStats.activeTherapists, icon: HeartPulse, tint: "bg-purple-500/10 text-purple-600" },
    { label: "Revenue", value: `$${dashboardStats.revenue.toLocaleString()}`, icon: DollarSign, tint: "bg-emerald-500/10 text-emerald-600" },
    { label: "Recovery rate", value: `${dashboardStats.recoveryRate}%`, icon: TrendingUp, tint: "bg-amber-500/10 text-amber-600" },
  ];

  return (
    <section className="py-10">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Clinic dashboard</h1>
            <p className="text-muted-foreground text-sm">A live snapshot of what's happening today.</p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search patients, therapists…" className="pl-9" />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {cards.map((c, i) => (
            <motion.div key={c.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-2xl border border-border bg-card p-5" style={{ boxShadow: "var(--shadow-card)" }}>
              <div className={`grid h-10 w-10 place-items-center rounded-xl ${c.tint}`}><c.icon className="h-5 w-5" /></div>
              <p className="mt-3 text-2xl font-bold">{c.value}</p>
              <p className="text-xs text-muted-foreground">{c.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6" style={{ boxShadow: "var(--shadow-card)" }}>
            <h3 className="font-semibold mb-4">Weekly sessions</h3>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={weeklyChart}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="day" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Bar dataKey="sessions" fill="var(--primary)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6" style={{ boxShadow: "var(--shadow-card)" }}>
            <h3 className="font-semibold mb-4">Revenue trend</h3>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={weeklyChart}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="day" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="var(--primary)" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-border bg-card overflow-hidden" style={{ boxShadow: "var(--shadow-card)" }}>
          <div className="p-5 border-b border-border flex justify-between items-center"><h3 className="font-semibold">Upcoming appointments</h3><span className="text-sm text-muted-foreground">{filtered.length} results</span></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50"><tr className="text-left">
                <th className="p-3 font-medium">ID</th><th className="p-3 font-medium">Patient</th><th className="p-3 font-medium">Therapist</th><th className="p-3 font-medium">Service</th><th className="p-3 font-medium">When</th><th className="p-3 font-medium">Status</th>
              </tr></thead>
              <tbody>
                {filtered.slice(0, 12).map((a) => {
                  const p = patients.find((x) => x.id === a.patientId)!;
                  const t = therapists.find((x) => x.id === a.therapistId)!;
                  const s = services.find((x) => x.id === a.serviceId)!;
                  return (
                    <tr key={a.id} className="border-t border-border hover:bg-muted/30">
                      <td className="p-3 font-mono text-xs">{a.id}</td>
                      <td className="p-3"><Link to="/patients/$id" params={{ id: p.id }} className="hover:text-primary">{p.name}</Link></td>
                      <td className="p-3">{t.name}</td>
                      <td className="p-3">{s.title}</td>
                      <td className="p-3">{a.date} · {a.time}</td>
                      <td className="p-3"><Badge variant={a.status === "Completed" ? "secondary" : a.status === "Cancelled" ? "destructive" : "default"}>{a.status}</Badge></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-border bg-card p-6" style={{ boxShadow: "var(--shadow-card)" }}>
          <h3 className="font-semibold mb-4">Recent patients</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {patients.slice(0, 8).map((p) => (
              <Link key={p.id} to="/patients/$id" params={{ id: p.id }} className="flex items-center gap-3 rounded-xl border border-border p-3 hover:border-primary/50">
                <img src={p.photo} alt={p.name} className="h-10 w-10 rounded-full object-cover" />
                <div className="min-w-0"><p className="font-medium truncate">{p.name}</p><p className="text-xs text-muted-foreground truncate">{p.condition}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}