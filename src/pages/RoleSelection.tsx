import { Link } from "react-router-dom";
import { User, Truck, ShoppingCart } from "lucide-react";

const options = [
  { role: "farmer", title: "Farmer", subtitle: "Manage crops, record harvests, track production.", icon: User },
  { role: "consumer", title: "Consumer", subtitle: "Trace origins, verify quality, make informed purchases.", icon: ShoppingCart },
];

const RoleSelection = () => {
  return (
    <div className="min-h-screen bg-[#020805] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-[#173421] bg-[#081310]/95 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.35)]">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_0.7fr]">
          <div className="space-y-6">
            <div className="text-sm uppercase tracking-[0.42em] text-lime-400">Access Portal</div>
            <h1 className="text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">Select your role</h1>
            <p className="max-w-xl text-sm leading-7 text-slate-400">
              Choose the role that best describes your FarmChainX workflow and get instant access to the right dashboard.
            </p>
          </div>

          <div className="space-y-4">
            {options.map(({ role, title, subtitle, icon: Icon }) => (
              <Link
                key={role}
                to={`/register?role=${role}`}
                className="group flex items-center justify-between rounded-3xl border border-[#122517] bg-[#08120f] px-6 py-5 text-left transition hover:border-lime-400/30 hover:bg-[#0d1d12]"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-[#0c1d14] text-lime-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-base font-semibold text-white">{title}</div>
                    <div className="mt-1 text-sm text-slate-400">{subtitle}</div>
                  </div>
                </div>
                <div className="text-lime-300">→</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
