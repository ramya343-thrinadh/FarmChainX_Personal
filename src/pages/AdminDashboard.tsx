import DashboardLayout from "../components/DashboardLayout";
import { BarChart3, Users, ShieldCheck, Layers } from "lucide-react";

const AdminDashboard = () => {
  const navItems = [
    { to: "/admin", label: "Dashboard", icon: BarChart3 },
    { to: "/admin/users", label: "Users", icon: Users },
    { to: "/admin/traceability", label: "Traceability", icon: Layers },
    { to: "/admin/settings", label: "Settings", icon: ShieldCheck },
  ];

  const stats = [
    { title: "Users", value: "1,247", subtitle: "+48 this week" },
    { title: "Verified Chains", value: "892", subtitle: "+12%" },
    { title: "Active Alerts", value: "7", subtitle: "3 high priority" },
    { title: "Uptime", value: "99.2%", subtitle: "Stable" },
  ];

  return (
    <DashboardLayout
      title="Admin Control"
      subtitle="Monitor and manage the FarmChainX ecosystem"
      roleLabel="Operator"
      activeRoute="/admin"
      userEmail="admin@demo.com"
      navItems={navItems}
    >
      <div className="space-y-8">
        <div className="grid gap-6 xl:grid-cols-4">
          {stats.map((item) => (
            <div key={item.title} className="rounded-[2rem] border border-[#18421d] bg-[#09130d] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{item.title}</p>
              <div className="mt-5 text-4xl font-black text-white">{item.value}</div>
              <p className="mt-3 text-sm text-lime-300">{item.subtitle}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-[#18421d] bg-[#09130d] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Live Activity</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Activity Feed</h2>
            <div className="mt-6 space-y-4">
              {[
                { label: "Info", message: "New farmer registered", actor: "Ramesh Kumar", tone: "text-sky-300" },
                { label: "Warning", message: "Quality alert flagged", actor: "AI System", tone: "text-amber-300" },
                { label: "Success", message: "Shipment verified", actor: "Inspector Patel", tone: "text-emerald-300" },
                { label: "Success", message: "Compliance check passed", actor: "Green Valley Farm", tone: "text-emerald-300" },
              ].map((event) => (
                <div key={event.message} className="rounded-3xl border border-[#14311a] bg-[#08130f] p-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] ${event.tone}`}>{event.label}</span>
                    <span className="text-xs text-slate-500">{event.actor}</span>
                  </div>
                  <p className="mt-4 text-sm text-slate-200">{event.message}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-[#18421d] bg-[#09130d] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
            <div className="mb-6">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Metrics</p>
              <h2 className="mt-2 text-3xl font-semibold text-white">Network</h2>
            </div>
            <div className="space-y-4">
              {[
                { label: "Farmers", value: "643", color: "bg-lime-400/70" },
                { label: "Consumers", value: "512", color: "bg-amber-400/70" },
                { label: "Distributors", value: "92", color: "bg-sky-400/70" },
              ].map((item) => (
                <div key={item.label} className="space-y-2 rounded-3xl border border-[#14311a] bg-[#08130f] p-5">
                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <span>{item.label}</span>
                    <span className="font-semibold text-white">{item.value}</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-900">
                    <div className={`h-full rounded-full ${item.color}`} style={{ width: item.label === "Farmers" ? "85%" : item.label === "Consumers" ? "68%" : "20%" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
