import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, ShoppingCart } from "lucide-react";

const roles = [
  { value: "farmer", label: "Farmer", description: "Manage crops, record harvests, track production.", icon: User },
  { value: "consumer", label: "Consumer", description: "Trace origins, verify quality, make informed choices.", icon: ShoppingCart },
];

const Landing = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("farmer");

  return (
    <div className="min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.9fr] lg:gap-12">
        {/* Left: Branding/Intro */}
        <section className="flex flex-col justify-center gap-8 rounded-[2rem] border border-[#1a3a1f] bg-[#08130e]/90 p-10 shadow-[0_40px_120px_rgba(0,0,0,0.35)]">
          <span className="text-sm uppercase tracking-[0.45em] text-lime-400">FarmTrace Connect</span>
          <div className="space-y-6">
            <p className="text-7xl font-black tracking-[-0.08em] text-white sm:text-8xl">TRACE.<br />TRUST.<br />TRANSFORM.</p>
            <p className="max-w-xl text-lg leading-8 text-slate-300">
              AI-powered agricultural traceability for every farm, distributor, and consumer. See every harvest, shipment, and quality checkpoint in one polished experience.
            </p>
          </div>
        </section>
        {/* Right: Role selection and actions */}
        <section className="flex flex-col justify-center gap-8 rounded-[2rem] border border-[#1a3a1f] bg-[#08130e]/90 p-10 shadow-[0_40px_120px_rgba(0,0,0,0.35)]">
          <div className="space-y-4">
            {roles.map(({ value, label, description, icon: Icon }) => (
              <button
                key={value}
                type="button"
                onClick={() => setRole(value)}
                className={`group flex w-full items-center justify-between rounded-3xl border px-5 py-5 text-left transition-all ${
                  role === value ? "border-lime-400 bg-[#14311c]/80 shadow-[0_0_0_1px_rgba(132,204,22,0.3)]" : "border-[#122217] bg-[#08110f] hover:border-[#3fff82]/20 hover:bg-[#0b1811]"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-[#0f1f14] text-lime-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex items-center gap-3 text-base font-semibold text-white">
                      {label}
                      <span className="rounded-full border border-lime-400/20 px-2 py-1 text-xs uppercase tracking-[0.22em] text-lime-200">{value === "farmer" ? "Producer" : value === "consumer" ? "End user" : "Operator"}</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-400">{description}</p>
                  </div>
                </div>
                <div
                  className={`h-5 w-5 rounded-full border border-lime-400/50 ${
                    role === value ? "bg-lime-400/90" : "bg-transparent"
                  }`}
                />
              </button>
            ))}
          </div>
          <button
            className="mt-8 w-full rounded-3xl bg-gradient-to-r from-lime-400 to-emerald-400 px-6 py-4 text-lg font-bold text-[#081310] shadow-lg transition hover:brightness-110"
            onClick={() => navigate(`/register?role=${role}`)}
          >
            Get Started
          </button>
          <div className="text-center mt-4">
            Already have an account? <a href="/login" className="text-lime-400 underline">Sign in</a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Landing;
