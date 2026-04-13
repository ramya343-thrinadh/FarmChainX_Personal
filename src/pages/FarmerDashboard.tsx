import { useMemo } from "react";
import { useFarmData } from "../context/FarmDataContext";

const FarmerDashboard = () => {
  const { crops, totalRevenue, shipmentCount, averageQuality } = useFarmData();

  const stats = useMemo(
    () => [
      { title: "Active Crops", value: crops.length.toString(), subtitle: "+1 this month" },
      { title: "Shipments", value: shipmentCount.toString(), subtitle: "5 in transit" },
      { title: "Revenue", value: `₹${totalRevenue.toLocaleString()}` , subtitle: "+18%" },
      { title: "Quality", value: `${averageQuality}%`, subtitle: "+2 pts" },
    ],
    [crops.length, shipmentCount, totalRevenue, averageQuality]
  );

  const recentCrops = crops.slice(-3).reverse();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stats.map((item) => (
          <div key={item.title} className="rounded-xl border border-[#19411f] bg-[#0a1812] p-3 shadow-[0_4px_16px_rgba(0,0,0,0.18)] flex flex-col items-center">
            <div className="text-[10px] uppercase tracking-[0.32em] text-lime-300 font-medium">{item.title}</div>
            <div className="mt-2 text-xl font-bold text-white">{item.value}</div>
            <div className="mt-1 text-xs text-lime-400">{item.subtitle}</div>
          </div>
        ))}
      </div>

      <div className="rounded-[1.75rem] border border-[#18421d] bg-[#09130d] p-5 shadow-[0_16px_50px_rgba(0,0,0,0.25)]">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400 mb-2">Recent Crops</p>
          <div className="space-y-3">
            {recentCrops.map((item) => (
              <div key={item.id} className="rounded-xl border border-[#173520] bg-[#08120f] p-3 flex items-center justify-between gap-2">
                <div>
                  <div className="text-base font-semibold text-white leading-tight">{item.name}</div>
                  <div className="text-xs text-slate-400">{item.id} · {item.type || '--'}</div>
                </div>
                <div className="flex flex-col items-end">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.status === "Harvested" ? "bg-emerald-500/15 text-emerald-300" : item.status === "Growing" ? "bg-amber-500/15 text-amber-300" : "bg-sky-500/15 text-sky-300"}`}>{item.status}</span>
                  <span className="text-xs text-lime-200 mt-1">{item.harvestDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;
