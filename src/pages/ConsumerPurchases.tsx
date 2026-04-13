import { useEffect, useState } from "react";

const ConsumerPurchases = () => {
  const [purchases, setPurchases] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("purchases") || "[]");
    setPurchases(data);
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Order History ({purchases.length})</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-[#101c13] rounded-xl">
          <thead>
            <tr className="text-left text-slate-400 border-b border-[#1a2a1e]">
              <th className="py-3 px-4">ID</th>
              <th className="py-3 px-4">Product</th>
              <th className="py-3 px-4">Qty</th>
              <th className="py-3 px-4">Total</th>
              <th className="py-3 px-4">Date</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Rating</th>
            </tr>
          </thead>
          <tbody>
            {purchases.map((row, idx) => (
              <tr key={row.id} className="border-b border-[#1a2a1e] text-white">
                <td className="py-2 px-4">{row.id}</td>
                <td className="py-2 px-4">{row.product}</td>
                <td className="py-2 px-4">{row.qty} {row.unit}</td>
                <td className="py-2 px-4 font-bold text-lime-300">{row.total}</td>
                <td className="py-2 px-4">{row.date}</td>
                <td className="py-2 px-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${row.status === "Delivered" ? "bg-emerald-900 text-emerald-300" : "bg-blue-900 text-blue-300"}`}>
                    {row.status}
                  </span>
                </td>
                <td className="py-2 px-4">
                  {row.rating ? (
                    <span className="text-blue-400 text-lg">{"★".repeat(row.rating)}</span>
                  ) : (
                    <span className="text-slate-500">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ConsumerPurchases;
