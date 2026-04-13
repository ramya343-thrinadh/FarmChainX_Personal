import { useState } from "react";

const traceRecords = [
  { stage: "Farm", location: "Green Valley Farm", timestamp: "Jan 15, 2026" },
  { stage: "Warehouse", location: "Central Storage Hub", timestamp: "Jan 18, 2026" },
  { stage: "Distribution", location: "Regional Logistics Center", timestamp: "Jan 22, 2026" },
  { stage: "Retail", location: "Local Marketplace", timestamp: "Jan 24, 2026" },
];

const FarmerTraceability = () => {
  const [productId, setProductId] = useState("");

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-[#18421d] bg-[#09130d] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
        <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Traceability Engine</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">Product trace</h2>
        <p className="mt-3 text-sm leading-7 text-slate-400">Search a product ID to uncover the full farm-to-fork journey.</p>
        <div className="mt-6 rounded-3xl border border-[#14311a] bg-[#08130f] p-5">
          <input
            value={productId}
            onChange={(event) => setProductId(event.target.value)}
            placeholder="Enter Product ID (e.g. FCX-2026-00847)"
            className="w-full rounded-3xl border border-[#14311a] bg-[#06120d] px-4 py-4 text-sm text-slate-100 outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/15"
          />
        </div>
      </div>

      <div className="space-y-4">
        <div className="rounded-[2rem] border border-[#14311a] bg-[#08130f] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Supply journey</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Verified trace history</h3>
          <div className="mt-6 space-y-4">
            {traceRecords.map((record) => (
              <div key={record.stage} className="rounded-3xl border border-[#122717] bg-[#06120c] p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{record.stage}</p>
                    <p className="mt-2 text-lg font-semibold text-white">{record.location}</p>
                  </div>
                  <span className="text-sm text-slate-400">{record.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerTraceability;
