import { useFarmData } from "../context/FarmDataContext";

const FarmerPayments = () => {
  const { payments, totalRevenue } = useFarmData();

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-[#18421d] bg-[#09130d] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Payments</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Recent payments</h2>
          </div>
          <div className="rounded-full border border-lime-400/30 bg-[#122614] px-4 py-3 text-sm font-semibold text-lime-200">
            Total revenue: ₹{totalRevenue.toLocaleString()}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {payments.map((payment) => (
          <div key={payment.id} className="rounded-[2rem] border border-[#14311a] bg-[#08130f] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{payment.status}</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">{payment.description}</h3>
              </div>
              <div className="text-right">
                <p className="text-3xl font-black text-white">₹{payment.amount.toLocaleString()}</p>
                <p className="mt-1 text-sm text-slate-400">{payment.date}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FarmerPayments;
