import type { ReactNode } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Home, Box, Layers, BarChart3, Users, ShieldCheck, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

type NavItem = {
  to: string;
  label: string;
  icon: typeof Home;
};

type DashboardLayoutProps = {
  title: string;
  subtitle: string;
  roleLabel: string;
  activeRoute: string;
  userEmail: string;
  navItems: NavItem[];
  children: ReactNode;
};

const DashboardLayout = ({ title, subtitle, roleLabel, activeRoute, user, userEmail = "-", navItems, children }: any) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#040907] text-slate-100">
      <div className="grid md:grid-cols-[260px_1fr] min-h-screen">
        <aside className="border-r border-[#19321f] bg-[#081310]/95 p-6 flex flex-col justify-between">
          <div className="space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3 rounded-3xl bg-[#0f1f17] px-4 py-3 ring-1 ring-[#60a561]/20 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-lime-500 to-emerald-500 text-slate-950">
                  <span className="text-lg font-bold">⟂</span>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.32em] text-lime-300">FARMCHAINX</p>
                  <p className="text-[11px] uppercase tracking-[0.44em] text-slate-400">{roleLabel}</p>
                </div>
              </div>
            </div>
            <nav className="space-y-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                    className={({ isActive }) =>
                      `group flex items-center gap-3 rounded-3xl px-4 py-4 text-sm font-semibold transition-all ${
                        isActive ? "bg-lime-400/20 text-lime-100 ring-2 ring-lime-400 shadow-lg" : "border border-transparent text-slate-300 hover:bg-white/5 hover:text-lime-200"
                      }`
                    }
                  style={({ isActive }) => ({ fontWeight: isActive ? 700 : 500 })}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="space-y-4 rounded-3xl border border-[#19411f] bg-[#07110f]/90 p-4">
            <div className="text-[11px] uppercase tracking-[0.45em] text-slate-400">Signed in as</div>
            <div className="text-sm font-semibold text-slate-100">
              {user && user.name ? user.name : user && user.email ? user.email : userEmail && userEmail !== '-' ? userEmail : 'Not signed in'}
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-3xl bg-lime-500/10 px-3 py-2 text-sm font-semibold text-lime-200 ring-1 ring-lime-500/25 hover:bg-lime-500/15"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </aside>

        <main className="p-6 sm:p-8">
          <div className="mb-8 rounded-[1.75rem] border border-[#1e3a20] bg-[#081310]/95 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.35)]">
            <div className="flex flex-col gap-3">
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.45em] text-lime-300">
                <span className="h-2 w-2 rounded-full bg-lime-400" /> system online
              </span>
              <div className="text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl">
                {title === 'Farmer Command' ? 'Farmer Dashboard' : title === 'Consumer Command' ? 'Consumer Dashboard' : title}
              </div>
              <p className="max-w-2xl text-sm text-slate-300">{subtitle}</p>
            </div>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
