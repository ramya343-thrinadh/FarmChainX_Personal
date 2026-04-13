import { useState } from "react";
import { useNavigate } from "react-router-dom";

const sampleProducts = [
  {
    id: "prod-1",
    name: "Fresh Tomatoes",
    price: 45,
    unit: "kg",
    farmer: "Ram Kumar",
    organic: true,
    review: 4.5,
    quality: 92,
  },
  {
    id: "prod-2",
    name: "Organic Carrots",
    price: 50,
    unit: "kg",
    farmer: "Vikram Singh",
    organic: true,
    review: 4.7,
    quality: 95,
  },
  {
    id: "prod-3",
    name: "Green Peppers",
    price: 60,
    unit: "kg",
    farmer: "Aarti Patel",
    organic: true,
    review: 4.2,
    quality: 89,
  },
  {
    id: "prod-4",
    name: "Basmati Rice",
    price: 90,
    unit: "kg",
    farmer: "Suresh Rao",
    organic: false,
    review: 4.8,
    quality: 97,
  },
  {
    id: "prod-5",
    name: "Fresh Spinach",
    price: 30,
    unit: "bunch",
    farmer: "Meena Kumari",
    organic: true,
    review: 4.1,
    quality: 85,
  },
  {
    id: "prod-6",
    name: "Red Onions",
    price: 35,
    unit: "kg",
    farmer: "Ajay Sharma",
    organic: false,
    review: 4.0,
    quality: 80,
  },
  {
    id: "prod-7",
    name: "Sweet Corn",
    price: 40,
    unit: "kg",
    farmer: "Sunita Devi",
    organic: true,
    review: 4.6,
    quality: 93,
  },
  {
    id: "prod-8",
    name: "Potatoes",
    price: 25,
    unit: "kg",
    farmer: "Ravi Kumar",
    organic: false,
    review: 3.9,
    quality: 78,
  },
  {
    id: "prod-9",
    name: "Cauliflower",
    price: 55,
    unit: "piece",
    farmer: "Priya Singh",
    organic: true,
    review: 4.3,
    quality: 88,
  },
  {
    id: "prod-10",
    name: "Fresh Cucumbers",
    price: 38,
    unit: "kg",
    farmer: "Deepak Joshi",
    organic: false,
    review: 4.4,
    quality: 90,
  },
];

const ConsumerMarketplace = () => {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id);
      if (found) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handlePay = () => {
    const purchases = JSON.parse(localStorage.getItem("purchases") || "[]");
    const now = new Date();
    const newPurchases = cart.map((item, idx) => ({
      id: `ORD-${String(purchases.length + idx + 1).padStart(3, "0")}`,
      product: item.name,
      qty: item.qty,
      unit: item.unit,
      total: "₹" + item.price * item.qty,
      date: now.toISOString().slice(0, 10),
      status: "Delivered",
      rating: 5,
    }));
    localStorage.setItem("purchases", JSON.stringify([...purchases, ...newPurchases]));
    setCart([]);
    setShowCart(false);
    alert("Payment successful! Products added to My Purchases.");
    navigate("/consumer/purchases");
  };

  // Search filter
  const filteredProducts = sampleProducts.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()) ||
    product.farmer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 relative">
      <h1 className="text-3xl font-bold mb-6">Marketplace</h1>
      <div className="mb-8 flex justify-center">
        <input
          type="text"
          className="w-full max-w-md px-4 py-2 rounded-xl border border-lime-400 bg-[#081310] text-white focus:outline-none focus:ring-2 focus:ring-lime-400"
          placeholder="Search for products or farmers..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.length === 0 ? (
          <div className="col-span-full text-center text-slate-400">No products found.</div>
        ) : (
          filteredProducts.map((product) => (
            <div key={product.id} className="rounded-2xl border border-lime-300 bg-[#101c13] p-4 flex flex-col items-start relative">
              <div className="font-bold text-lg text-white mb-1">{product.name}</div>
              <div className="text-slate-400 mb-1">Farmer: {product.farmer}</div>
              <div className="text-lime-300 font-semibold mb-2">₹{product.price}/{product.unit}</div>
              <div className="mb-1 text-yellow-300">Review: {product.review} / 5</div>
              <div className="mb-2 text-emerald-300">Quality: {product.quality}%</div>
              {product.organic && <span className="bg-emerald-700 text-white text-xs px-2 py-1 rounded-full mb-2">Organic</span>}
              <button
                className="absolute top-4 right-4 rounded-full bg-gradient-to-r from-lime-400 to-emerald-400 p-2 text-[#081310] shadow-lg hover:brightness-110"
                title="Add to Cart"
                onClick={() => addToCart(product)}
              >
                <span role="img" aria-label="cart">🛒</span>
              </button>
            </div>
          ))
        )}
      </div>
      <button
        className="fixed bottom-8 right-8 z-50 rounded-full bg-gradient-to-r from-lime-400 to-emerald-400 p-4 text-[#081310] shadow-2xl font-bold text-lg hover:brightness-110"
        onClick={() => setShowCart(true)}
      >
        🛒 Cart ({cart.length})
      </button>

      {/* Cart Drawer */}
      {showCart && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-end z-50">
          <div className="w-full max-w-md bg-[#101c13] h-full p-8 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Your Cart</h2>
              <button className="text-white text-2xl" onClick={() => setShowCart(false)}>&times;</button>
            </div>
            {cart.length === 0 ? (
              <div className="text-slate-400">Your cart is empty.</div>
            ) : (
              <div className="space-y-4 flex-1 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between bg-[#162417] rounded-xl p-4">
                    <div>
                      <div className="font-semibold text-white">{item.name}</div>
                      <div className="text-slate-400 text-sm">{item.farmer}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lime-300 font-bold">₹{item.price} x {item.qty}</span>
                      <button
                        className="ml-2 px-2 py-1 bg-red-600 text-white rounded"
                        onClick={() => setCart(cart.filter((p) => p.id !== item.id))}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {cart.length > 0 && (
              <div className="mt-6">
                <button
                  className="w-full rounded-xl bg-gradient-to-r from-lime-400 to-emerald-400 px-6 py-3 text-base font-bold text-[#081310] shadow-lg transition hover:brightness-110"
                  onClick={handlePay}
                >
                  Proceed to Pay
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ConsumerMarketplace;
