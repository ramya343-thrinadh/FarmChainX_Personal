import { useFarmData } from "../context/FarmDataContext";

const FarmerAnalytics = () => {
  const { crops, totalRevenue, shipmentCount, averageQuality } = useFarmData();

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-[#18421d] bg-[#09130d] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
        <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Performance Metrics</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">Farm Analytics</h2>
        <p className="mt-3 text-sm leading-7 text-slate-400">Track your farm’s performance, revenue, and yield trends with real-time analytics data.</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-4">
        <div className="rounded-[2rem] border border-[#14311a] bg-[#08130f] p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Total revenue</p>
          <p className="mt-4 text-4xl font-black text-white">₹{totalRevenue.toLocaleString()}</p>
          <p className="mt-3 text-sm text-lime-300">+22% vs last season</p>
        </div>
        <div className="rounded-[2rem] border border-[#14311a] bg-[#08130f] p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Yield rate</p>
          <p className="mt-4 text-4xl font-black text-white">{averageQuality}%</p>
          <p className="mt-3 text-sm text-lime-300">+6 pts</p>
        </div>
        <div className="rounded-[2rem] border border-[#14311a] bg-[#08130f] p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Crops harvested</p>
          <p className="mt-4 text-4xl font-black text-white">{crops.filter((crop) => crop.status === "Harvested").length}</p>
          <p className="mt-3 text-sm text-lime-300">This season</p>
        </div>
        <div className="rounded-[2rem] border border-[#14311a] bg-[#08130f] p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Shipments</p>
          <p className="mt-4 text-4xl font-black text-white">{shipmentCount}</p>
          <p className="mt-3 text-sm text-lime-300">+12 this month</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[2rem] border border-[#14311a] bg-[#08130f] p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Revenue</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">Monthly earnings</h3>
          <div className="mt-6 flex items-end gap-3">
            <div className="h-40 w-full rounded-3xl bg-gradient-to-t from-lime-500/20 to-transparent" />
            <div className="space-y-2 text-sm text-slate-400">
              <p>Sep</p>
              <p>Oct</p>
              <p>Nov</p>
            </div>
          </div>
        </div>
        <div className="rounded-[2rem] border border-[#14311a] bg-[#08130f] p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Crop breakdown</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">Distribution</h3>
          <div className="mt-6 space-y-4">
            {[
              { label: "Rice", value: 35, color: "bg-lime-400" },
              { label: "Wheat", value: 25, color: "bg-amber-400" },
              { label: "Vegetables", value: 22, color: "bg-sky-400" },
              { label: "Fruits", value: 18, color: "bg-emerald-400" },
            ].map((item) => (
              <div key={item.label} className="space-y-2">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>{item.label}</span>
                  <span>{item.value}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-900">
                  <div className={`${item.color} h-full`} style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerAnalytics;
