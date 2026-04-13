import { type FormEvent, type ChangeEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFarmData } from "../context/FarmDataContext";

const FarmerAddProduct = () => {
  const { addCrop } = useFarmData();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [type, setType] = useState("");
  const [harvestDate, setHarvestDate] = useState("");
  const [location, setLocation] = useState("");
  const [quality, setQuality] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPhotoUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const [popup, setPopup] = useState<string | null>(null);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name || !quantity || !harvestDate || !location) {
      setPopup("Please fill all required fields");
      return;
    }
    addCrop({
      name,
      quantity,
      type,
      harvestDate,
      location,
      photoUrl,
      price: price ? Number(price) : 0,
      quality: Number(quality),
    });
    setPopup("Crop added successfully!");
    setTimeout(() => {
      setPopup(null);
      navigate("/farmer/my-products");
    }, 1200);
  };

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-[#18421d] bg-[#09130d] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
        <div className="text-sm uppercase tracking-[0.35em] text-slate-400">Crop Details</div>
        <h2 className="mt-4 text-3xl font-semibold text-white">Add Crop</h2>
        <p className="mt-2 text-sm text-slate-400">Create a new crop record and store harvest inventory details.</p>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-6 lg:grid-cols-2">
          <label className="space-y-3 rounded-3xl border border-[#14311a] bg-[#08130f] p-5">
            <span className="text-sm font-semibold text-white">Crop Name *</span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Organic Wheat"
              className="w-full rounded-3xl border border-[#122b1d] bg-[#06120d] px-4 py-4 text-sm text-slate-100 outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/15"
            />
          </label>

          <label className="space-y-3 rounded-3xl border border-[#14311a] bg-[#08130f] p-5">
            <span className="text-sm font-semibold text-white">Quantity *</span>
            <input
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
              placeholder="e.g. 500 kg"
              className="w-full rounded-3xl border border-[#122b1d] bg-[#06120d] px-4 py-4 text-sm text-slate-100 outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/15"
            />
          </label>

          <label className="space-y-3 rounded-3xl border border-[#14311a] bg-[#08130f] p-5">
            <span className="text-sm font-semibold text-white">Price per Unit (Optional)</span>
            <input
              type="number"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              placeholder="e.g. 50"
              className="w-full rounded-3xl border border-[#122b1d] bg-[#06120d] px-4 py-4 text-sm text-slate-100 outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/15"
            />
          </label>

          <label className="space-y-3 rounded-3xl border border-[#14311a] bg-[#08130f] p-5">
            <span className="text-sm font-semibold text-white">Harvest Date *</span>
            <div className="relative">
              <input
                type="date"
                value={harvestDate}
                onChange={(event) => setHarvestDate(event.target.value)}
                className="w-full rounded-3xl border border-[#122b1d] bg-[#06120d] px-4 py-4 text-sm text-slate-100 outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/15 pr-12"
                placeholder="yyyy-mm-dd"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-lime-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="4" fill="none" stroke="currentColor" strokeWidth="2" rx="2"/><path stroke="currentColor" strokeWidth="2" d="M16 2v4M8 2v4M3 10h18"/></svg>
              </span>
            </div>
          </label>

          <label className="space-y-3 rounded-3xl border border-[#14311a] bg-[#08130f] p-5">
            <span className="text-sm font-semibold text-white">Location *</span>
            <input
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Farm location"
              className="w-full rounded-3xl border border-[#122b1d] bg-[#06120d] px-4 py-4 text-sm text-slate-100 outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/15"
            />
          </label>

          <label className="space-y-3 rounded-3xl border border-[#14311a] bg-[#08130f] p-5">
            <span className="text-sm font-semibold text-white">Quality (%)</span>
            <input
              type="number"
              value={quality}
              onChange={(event) => setQuality(event.target.value)}
              placeholder="e.g. 85"
              className="w-full rounded-3xl border border-[#122b1d] bg-[#06120d] px-4 py-4 text-sm text-slate-100 outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/15"
            />
            <p className="text-xs text-slate-500">Enter a numerical quality score (0-100).</p>
          </label>

          <label className="space-y-3 rounded-3xl border border-[#14311a] bg-[#08130f] p-5 lg:col-span-2">
            <span className="text-sm font-semibold text-white">Product Image (Optional)</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full rounded-3xl border border-[#122b1d] bg-[#06120d] px-4 py-4 text-sm text-slate-100 outline-none file:rounded-3xl file:border-0 file:bg-[#102914] file:px-4 file:py-3 file:text-slate-100 file:font-semibold"
            />
            {photoUrl ? (
              <img src={photoUrl} alt="Product preview" className="mt-4 h-40 w-full rounded-3xl object-cover" />
            ) : (
              <div className="mt-4 rounded-3xl border border-dashed border-[#122b1d] bg-[#06120d] p-6 text-center text-sm text-slate-500">
                No photo chosen
              </div>
            )}
          </label>

          <button
            type="submit"
            className="lg:col-span-2 inline-flex items-center justify-center rounded-3xl bg-gradient-to-r from-lime-500 to-emerald-500 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:brightness-110"
          >
            Add Crop
          </button>
          {popup && (
            <div className="lg:col-span-2 mt-4 rounded bg-emerald-100 px-4 py-2 text-center text-emerald-800">{popup}</div>
          )}
        </form>
      </div>
    </div>
  );
};

export default FarmerAddProduct;
