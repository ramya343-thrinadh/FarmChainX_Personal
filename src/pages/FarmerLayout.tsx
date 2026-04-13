import { Outlet } from "react-router-dom";
import { BarChart3, Box, DollarSign } from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";
import { useAuth } from "../context/AuthContext";

const FarmerLayout = () => {
  const { user } = useAuth();

  const navItems = [
    { to: "/farmer", label: "Dashboard", icon: BarChart3 },
    { to: "/farmer/add-product", label: "Add Crop", icon: DollarSign },
    { to: "/farmer/my-products", label: "My Crops", icon: Box },
    { to: "/farmer/payments", label: "Payments", icon: DollarSign },
  ];

  return (
    <DashboardLayout
      title="Farmer Dashboard"
      subtitle="Overview of your farm operations and supply chain"
      roleLabel="Producer"
      navItems={navItems}
      user={user}
    >
      <Outlet />
    </DashboardLayout>
  );
};

export default FarmerLayout;
