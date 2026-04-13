import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [role, setRole] = useState("farmer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [popup, setPopup] = useState<string | null>(null);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name || !email || !password) {
      setPopup("Name, email and password required");
      return;
    }
    const result = login({ name, email, role: role as "farmer" | "consumer" | "admin" }, password);
    if (result.success) {
      setPopup("Login successful!");
      setTimeout(() => navigate(`/${role}`), 1000);
    } else {
      setPopup(result.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#020805] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_0.9fr]">
        <div className="rounded-[2rem] border border-[#173421] bg-[#081310]/95 p-10 shadow-[0_40px_120px_rgba(0,0,0,0.35)]">
          <span className="text-sm uppercase tracking-[0.45em] text-lime-400">FarmChainX</span>
          <h1 className="mt-6 text-4xl font-black tracking-[-0.04em] text-white">Sign in to your portal</h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
            Access your role-specific command center for farmers, consumers, and administrators.
          </p>
          <div className="mt-10 space-y-4 rounded-3xl border border-[#1f3928] bg-[#081310] p-6">
            <label className="block text-sm uppercase tracking-[0.35em] text-slate-400">Role</label>
            <select
              value={role}
              onChange={(event) => setRole(event.target.value)}
              className="w-full rounded-3xl border border-[#1f3928] bg-[#081310] px-4 py-4 text-sm text-slate-100 outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/15"
            >
              <option value="farmer">Farmer</option>
              <option value="consumer">Consumer</option>
            </select>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-[2rem] border border-[#173421] bg-[#081310]/95 p-10 shadow-[0_40px_120px_rgba(0,0,0,0.35)]"
        >
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-white">Login details</h2>
              <p className="mt-2 text-sm text-slate-400">Enter your workspace credentials to continue.</p>
            </div>

            <div className="space-y-3">
              <label className="block text-sm uppercase tracking-[0.35em] text-slate-400">Name</label>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                className="w-full rounded-3xl border border-[#1f3928] bg-[#081310] px-4 py-4 text-sm text-slate-100 outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/15"
              />
            </div>
            <div className="space-y-3">
              <label className="block text-sm uppercase tracking-[0.35em] text-slate-400">Name</label>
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
                placeholder="••••••••"
                className="w-full rounded-3xl border border-[#1f3928] bg-[#081310] px-4 py-4 text-sm text-slate-100 outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/15"
              />
            </div>
            <button type="submit" className="inline-flex w-full items-center justify-center rounded-3xl bg-gradient-to-r from-lime-500 to-emerald-500 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:brightness-110">
              Continue
            </button>
            {popup && (
              <div className="mt-2 rounded bg-emerald-100 px-4 py-2 text-center text-emerald-800">{popup}</div>
            )}
            <p className="text-center text-sm text-slate-500">
              Not registered? <button type="button" onClick={() => navigate("/register?role=farmer")} className="text-lime-300 underline">Create an account</button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
