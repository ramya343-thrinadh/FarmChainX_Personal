import { Outlet, useLocation } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import { BarChart3, Layers, Box } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const ConsumerLayout = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navItems = [
    { to: "/consumer", label: "Dashboard", icon: BarChart3 },
    { to: "/consumer/marketplace", label: "Marketplace", icon: Box },
    { to: "/consumer/trace", label: "Trace Product", icon: Layers },
    { to: "/consumer/purchases", label: "My Purchases", icon: Box },
  ];

  return (
    <DashboardLayout
      title="Consumer Dashboard"
      subtitle="Discover verified products and trace their journey"
      roleLabel="End user"
      navItems={navItems}
      user={user}
      activeRoute={location.pathname}
    >
      <Outlet />
    </DashboardLayout>
  );
};

export default ConsumerLayout;
