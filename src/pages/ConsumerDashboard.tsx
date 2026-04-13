import { useEffect, useState } from "react";

const ConsumerDashboard = () => {
  // Dynamic stats
  const [traced, setTraced] = useState(0);
  const [purchases, setPurchases] = useState(0);
  const [verified] = useState(22); // Placeholder
  const [avgScore] = useState(93); // Placeholder

  useEffect(() => {
    // Purchases
    const purchaseList = JSON.parse(localStorage.getItem("purchases") || "[]");
    setPurchases(purchaseList.reduce((sum, p) => sum + (parseInt(p.qty) || 1), 0));
    // Traced
    const tracedList = JSON.parse(localStorage.getItem("traced") || "[]");
    setTraced(tracedList.length);
  }, []);

  const stats = [
    { title: "Traced", value: traced, subtitle: "+this week" },
    { title: "Verified", value: verified, subtitle: "91.6% rate" },
    { title: "Avg Score", value: avgScore, subtitle: "+2 pts" },
    { title: "Purchases", value: purchases, subtitle: "This month" },
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div key={item.title} className="rounded-[2rem] border border-[#18421d] bg-[#09130d] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)] flex flex-col items-start">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{item.title}</p>
            <div className="mt-5 text-4xl font-black text-white">{item.value}</div>
            <p className="mt-3 text-sm text-lime-300">{item.subtitle}</p>
          </div>
        ))}
      </div>
      {/* Add more consumer dashboard content here as needed */}
    </div>
  );
};

export default ConsumerDashboard;
