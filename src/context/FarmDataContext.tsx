import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type Crop = {
  id: string;
  name: string;
  quantity: string;
  price: number;
  type: string;
  harvestDate: string;
  location: string;
  quality: number;
  photoUrl?: string;
  status: string;
};

type Payment = {
  id: string;
  description: string;
  amount: number;
  date: string;
  status: string;
};

type FarmDataContextValue = {
  crops: Crop[];
  payments: Payment[];
  addCrop: (newCrop: Omit<Crop, "id" | "status">) => void;
  addPayment: (payment: Omit<Payment, "id">) => void;
  totalRevenue: number;
  shipmentCount: number;
  averageQuality: number;
};

const FarmDataContext = createContext<FarmDataContextValue | undefined>(undefined);

const defaultCrops: Crop[] = [
  {
    id: "FCX-0847",
    name: "Organic Rice",
    quantity: "2,400 kg",
    price: 48,
    type: "Grain",
    harvestDate: "2026-02-28",
    location: "Punjab Farm",
    quality: 88,
    photoUrl: "",
    status: "Harvested",
  },
  {
    id: "FCX-1203",
    name: "Wheat",
    quantity: "1,800 kg",
    price: 35,
    type: "Grain",
    harvestDate: "2026-03-15",
    location: "Madhya Pradesh",
    quality: 82,
    photoUrl: "",
    status: "Growing",
  },
];

const defaultPayments: Payment[] = [
  { id: "PAY-001", description: "Seed purchase for winter season", amount: 7800, date: "2026-02-10", status: "Completed" },
  { id: "PAY-002", description: "Transport advance for shipment", amount: 4200, date: "2026-02-22", status: "Completed" },
  { id: "PAY-003", description: "Packaging material payment", amount: 2600, date: "2026-03-02", status: "Pending" },
];

const computeStatus = (harvestDate: string) => {
  const harvest = new Date(harvestDate);
  const today = new Date();
  const diff = (harvest.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
  if (diff <= 0) return "Harvested";
  if (diff < 30) return "Growing";
  return "Planted";
};

export const FarmDataProvider = ({ children }: { children: ReactNode }) => {
  const [crops, setCrops] = useState<Crop[]>(() => {
    const stored = localStorage.getItem("farmchainx_crops");
    if (stored) {
      try {
        return JSON.parse(stored) as Crop[];
      } catch {
        return defaultCrops;
      }
    }
    return defaultCrops;
  });

  const [payments, setPayments] = useState<Payment[]>(() => {
    const stored = localStorage.getItem("farmchainx_payments");
    if (stored) {
      try {
        return JSON.parse(stored) as Payment[];
      } catch {
        return defaultPayments;
      }
    }
    return defaultPayments;
  });

  useEffect(() => {
    localStorage.setItem("farmchainx_crops", JSON.stringify(crops));
  }, [crops]);

  useEffect(() => {
    localStorage.setItem("farmchainx_payments", JSON.stringify(payments));
  }, [payments]);

  const addCrop = (newCrop: Omit<Crop, "id" | "status">) => {
    setCrops((current) => [
      ...current,
      {
        id: `FCX-${Math.floor(Math.random() * 9000 + 1000)}`,
        status: computeStatus(newCrop.harvestDate),
        ...newCrop,
      },
    ]);
  };

  const addPayment = (payment: Omit<Payment, "id">) => {
    setPayments((current) => [
      { id: `PAY-${current.length + 1}`.padStart(8, "0"), ...payment },
      ...current,
    ]);
  };

  const totalRevenue = useMemo(() => payments.reduce((sum, item) => sum + item.amount, 0), [payments]);
  const shipmentCount = 5;
  const averageQuality = useMemo(() => {
    if (crops.length === 0) return 90;
    return Math.round(86 + crops.length * 2.5);
  }, [crops.length]);

  return (
    <FarmDataContext.Provider value={{ crops, payments, addCrop, addPayment, totalRevenue, shipmentCount, averageQuality }}>
      {children}
    </FarmDataContext.Provider>
  );
};

export const useFarmData = () => {
  const context = useContext(FarmDataContext);
  if (!context) {
    throw new Error("useFarmData must be used within FarmDataProvider");
  }
  return context;
};
