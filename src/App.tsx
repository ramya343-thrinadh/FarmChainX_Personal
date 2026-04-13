import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { FarmDataProvider } from "./context/FarmDataContext";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import RoleSelection from "./pages/RoleSelection";
import FarmerLayout from "./pages/FarmerLayout";
import FarmerDashboard from "./pages/FarmerDashboard";
import FarmerCrops from "./pages/FarmerCrops";
import FarmerPayments from "./pages/FarmerPayments";
import FarmerAddProduct from "./pages/FarmerAddProduct";
import ConsumerDashboard from "./pages/ConsumerDashboard";
import ConsumerMarketplace from "./pages/ConsumerMarketplace";
import ConsumerLayout from "./pages/ConsumerLayout";
import ConsumerTraceProduct from "./pages/ConsumerTraceProduct";
import ConsumerPurchases from "./pages/ConsumerPurchases";
import AdminDashboard from "./pages/AdminDashboard";

const App = () => {
  return (
    <AuthProvider>
      <FarmDataProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/role" element={<RoleSelection />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/farmer" element={<FarmerLayout />}>
            <Route index element={<FarmerDashboard />} />
            <Route path="add-product" element={<FarmerAddProduct />} />
            <Route path="my-products" element={<FarmerCrops />} />
            <Route path="payments" element={<FarmerPayments />} />
          </Route>
          <Route path="/consumer" element={<ConsumerLayout />}>
            <Route index element={<ConsumerDashboard />} />
            <Route path="marketplace" element={<ConsumerMarketplace />} />
            <Route path="trace" element={<ConsumerTraceProduct />} />
            <Route path="purchases" element={<ConsumerPurchases />} />
          </Route>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </FarmDataProvider>
    </AuthProvider>
  );
};

export default App;
