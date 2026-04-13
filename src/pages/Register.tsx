import { type FormEvent, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const roleLabels: Record<string, string> = {
  farmer: "Farmer",
  consumer: "Consumer",
  admin: "Admin",
};

const Register = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { register } = useAuth();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [popup, setPopup] = useState<string | null>(null);

  const role = useMemo(() => searchParams.get("role") || "farmer", [searchParams]);
  const roleLabel = roleLabels[role] || "Farmer";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email || !password) {
      setPopup("Email and password required");
      return;
    }
    const result = register({ name: name || `${roleLabel} User`, email, role: role as "farmer" | "consumer" | "admin" }, password);
    if (result.success) {
      setPopup("Registration successful!");
      setTimeout(() => navigate(`/${role}`), 1000);
    } else {
      setPopup(result.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#020805] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl rounded-[2rem] border border-[#173421] bg-[#081310]/95 p-10 shadow-[0_40px_120px_rgba(0,0,0,0.35)]">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_0.7fr]">
          <div className="space-y-6">
            <span className="text-sm uppercase tracking-[0.45em] text-lime-400">Register</span>
            <h1 className="text-4xl font-black tracking-[-0.04em] text-white">{roleLabel} onboarding</h1>
            <p className="max-w-xl text-sm leading-7 text-slate-400">
              Create an account for FarmChainX and start managing your supply chain with rich insights, traceability, and quality monitoring.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 rounded-[2rem] border border-[#1f3928] bg-[#081310] p-8">
            <div className="space-y-3">
              <label className="block text-sm uppercase tracking-[0.35em] text-slate-400">Full name</label>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                className="w-full rounded-3xl border border-[#1f3928] bg-[#081310] px-4 py-4 text-sm text-slate-100 outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/15"
              />
            </div>
            <div className="space-y-3">
              <label className="block text-sm uppercase tracking-[0.35em] text-slate-400">Email</label>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@farm.io"
                className="w-full rounded-3xl border border-[#1f3928] bg-[#081310] px-4 py-4 text-sm text-slate-100 outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/15"
              />
            </div>
            <div className="space-y-3">
              <label className="block text-sm uppercase tracking-[0.35em] text-slate-400">Password</label>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Create a password"
                className="w-full rounded-3xl border border-[#1f3928] bg-[#081310] px-4 py-4 text-sm text-slate-100 outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/15"
              />
            </div>
            <button type="submit" className="inline-flex w-full items-center justify-center rounded-3xl bg-gradient-to-r from-lime-500 to-emerald-500 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:brightness-110">
              Create {roleLabel} account
            </button>
            {popup && (
              <div className="mt-2 rounded bg-emerald-100 px-4 py-2 text-center text-emerald-800">{popup}</div>
            )}
            <p className="text-center text-sm text-slate-500">
              Already have an account? <button type="button" onClick={() => navigate("/login")} className="text-lime-300 underline">Log in</button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
