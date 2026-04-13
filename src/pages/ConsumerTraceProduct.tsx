import { useState } from "react";

const mockProduct = {
  code: "FCX-A1B2",
  name: "Organic Wheat",
  farmer: "John Farmer",
  origin: "Punjab Farm",
  harvestDate: "Feb 15, 2026",
  quantity: "500 kg",
  scannedAt: "6:35:07 pm",
  quality: 92,
  risk: "No contaminants detected",
};

const ConsumerTraceProduct = () => {
  const [input, setInput] = useState("");
  const [scanned, setScanned] = useState(false);
  const [product, setProduct] = useState(null);
  const [showNotif, setShowNotif] = useState(false);

  const handleScan = () => {
    // Simulate scan
    setProduct(mockProduct);
    setScanned(true);
    setShowNotif(true);
    // Save to traced list in localStorage
    const tracedList = JSON.parse(localStorage.getItem("traced") || "[]");
    tracedList.push({ ...mockProduct, scannedAt: new Date().toLocaleTimeString() });
    localStorage.setItem("traced", JSON.stringify(tracedList));
    setTimeout(() => setShowNotif(false), 2000);
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 p-8">
      {/* Scanner */}
      <div className="bg-white/5 rounded-2xl p-6 w-full md:max-w-xs flex flex-col items-center border border-slate-200">
        <h2 className="text-2xl font-bold mb-4">Camera Scanner</h2>
        <div className="w-64 h-48 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center mb-4">
          <span className="text-5xl text-slate-400 mb-2">📷</span>
          <span className="text-slate-500">Tap to scan a QR code with your camera.</span>
        </div>
        <input
          className="w-full mt-2 mb-4 px-4 py-2 rounded border border-slate-300 bg-transparent text-slate-200 focus:outline-none"
          placeholder="Enter tracking code or scan QR"
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        <button
          className="w-full rounded-xl bg-gradient-to-r from-lime-400 to-emerald-400 px-6 py-2 text-base font-bold text-[#081310] shadow-lg transition hover:brightness-110"
          onClick={handleScan}
        >
          <span role="img" aria-label="scan">📷</span> Scan
        </button>
      </div>
      {/* Product Details */}
      {scanned && product && (
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white/5 rounded-2xl p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-2xl font-bold">{product.name}</h2>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 font-bold">Scanned</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-slate-300 mb-2">
              <div>
                <div className="text-xs">Code</div>
                <div className="font-bold text-slate-100">{product.code}</div>
              </div>
              <div>
                <div className="text-xs">Origin</div>
                <div className="font-bold text-slate-100">{product.origin}</div>
              </div>
              <div>
                <div className="text-xs">Farmer</div>
                <div className="font-bold text-slate-100">{product.farmer}</div>
              </div>
              <div>
                <div className="text-xs">Quantity</div>
                <div className="font-bold text-slate-100">{product.quantity}</div>
              </div>
              <div>
                <div className="text-xs">Harvest Date</div>
                <div className="font-bold text-slate-100">{product.harvestDate}</div>
              </div>
              <div>
                <div className="text-xs">Scanned At</div>
                <div className="font-bold text-slate-100">{product.scannedAt}</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6">
            <div className="bg-white/5 rounded-2xl p-6 border border-slate-200 flex flex-col items-center">
              <div className="text-lg font-bold mb-2">AI Quality Analysis</div>
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg width="96" height="96">
                  <circle cx="48" cy="48" r="40" stroke="#334155" strokeWidth="10" fill="none" />
                  <circle cx="48" cy="48" r="40" stroke="#22c55e" strokeWidth="10" fill="none" strokeDasharray={251.2} strokeDashoffset={251.2 * (1 - product.quality / 100)} />
                </svg>
                <span className="absolute text-2xl font-bold text-lime-400">{product.quality}%</span>
              </div>
              <div className="mt-2 text-slate-300">Quality Score</div>
            </div>
            <div className="bg-white/5 rounded-2xl p-6 border border-slate-200">
              <div className="text-lg font-bold mb-2">Risk Assessment</div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-emerald-400 text-xl">✔</span>
                <span className="font-bold text-emerald-300">Contamination Risk</span>
              </div>
              <div className="text-slate-300">{product.risk}</div>
            </div>
          </div>
        </div>
      )}
      {/* Notification */}
      {showNotif && (
        <div className="fixed bottom-8 right-8 bg-white rounded-xl shadow-lg px-6 py-4 text-[#081310] font-bold z-50">
          Product scanned!<br />{product?.name} added to scanned list
        </div>
      )}
    </div>
  );
};

export default ConsumerTraceProduct;
