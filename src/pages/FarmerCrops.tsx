import { useMemo } from "react";
import { useFarmData } from "../context/FarmDataContext";

const FarmerCrops = () => {
  const { crops } = useFarmData();
  const recentCrops = [...crops].slice(-3).reverse();

  const totalCrops = crops.length;
  const cropCounts = useMemo(
    () => ({
      harvested: crops.filter((item) => item.status === "Harvested").length,
      growing: crops.filter((item) => item.status === "Growing").length,
      planted: crops.filter((item) => item.status === "Planted").length,
    }),
    [crops]
  );

  // Sort crops by harvestDate descending (most recent first)
  const sortedCrops = [...crops].sort((a, b) => {
    if (!a.harvestDate) return 1;
    if (!b.harvestDate) return -1;
    return new Date(b.harvestDate).getTime() - new Date(a.harvestDate).getTime();
  });

  return (
    <div className="max-w-3xl mx-auto mt-8">
      <h2 className="text-2xl font-bold text-white mb-6">My Crops</h2>
      <div className="rounded-2xl border border-[#18421d] bg-[#09130d] p-6 shadow-[0_10px_40px_rgba(0,0,0,0.2)]">
        <table className="w-full text-left">
          <thead>
            <tr className="text-lime-300 text-sm uppercase">
              <th className="py-2">ID</th>
              <th className="py-2">Name</th>
              <th className="py-2">Type</th>
              <th className="py-2">Qty</th>
              <th className="py-2">Date</th>
              <th className="py-2">Location</th>
              <th className="py-2">Quality</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {sortedCrops.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center text-slate-400 py-8">No crops found.</td>
              </tr>
            ) : (
              sortedCrops.map((crop) => (
                <tr key={crop.id} className="border-b border-[#14311a] last:border-0 hover:bg-[#0f1f17] transition">
                  <td className="py-2 text-lime-200 font-mono">{crop.id}</td>
                  <td className="py-2 text-white font-semibold">{crop.name}</td>
                  <td className="py-2 text-slate-300">{crop.type}</td>
                  <td className="py-2 text-slate-300">{crop.quantity}{crop.unit ? ` ${crop.unit}` : ''}</td>
                  <td className="py-2 text-slate-300">{crop.harvestDate}</td>
                  <td className="py-2 text-slate-300">{crop.location}</td>
                  <td className="py-2 text-slate-300">{crop.quality ?? "--"}%</td>
                  <td className="py-2">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${crop.status === "Harvested" ? "bg-emerald-500/15 text-emerald-300" : crop.status === "Growing" ? "bg-amber-500/15 text-amber-300" : "bg-sky-500/15 text-sky-300"}`}>{crop.status}</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FarmerCrops;
