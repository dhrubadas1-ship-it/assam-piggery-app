"use client";

import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { SidebarNav } from "@/components/SidebarNav";
import FarmersTable from "@/components/FarmersTable";
import OverviewChart from "@/components/OverviewChart";
import FarmersDistributionChart from "@/components/FarmersDistributionChart";
import IllnessPredictionForm from "@/components/IllnessPredictionForm";
import VetVisitsPage from "@/pages/VetVisitsPage";
import MarketPriceChart from "@/components/MarketPriceChart";
import ProductsPage from "@/pages/ProductsPage";
import PigRecordsPage from "@/pages/PigRecordsPage";
import KpiCards from "@/components/KpiCards";
import OffersPage from "@/pages/OffersPage";
import BusinessIndexPage from "@/pages/BusinessIndexPage"; // Import the new BusinessIndexPage
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { PiggyBank, Stethoscope, LineChart, ShoppingBag, CalendarDays, Users, Settings, LogOut, PawPrint, Gift, TrendingUp } from "lucide-react"; // Added TrendingUp icon
import { supabase } from "@/lib/supabaseClient";
import { showSuccess, showError } from "@/utils/toast";

const sidebarNavItems = [
  {
    title: "Overview",
    href: "/dashboard",
    icon: LineChart,
  },
  {
    title: "Farmers",
    href: "/dashboard/farmers",
    icon: Users,
  },
  {
    title: "Pig Records",
    href: "/dashboard/pig-records",
    icon: PawPrint,
  },
  {
    title: "Illness Prediction",
    href: "/dashboard/illness",
    icon: Stethoscope,
  },
  {
    title: "Market Price",
    href: "/dashboard/market",
    icon: PiggyBank,
  },
  {
    title: "Feed & Medicine",
    href: "/dashboard/products",
    icon: ShoppingBag,
  },
  {
    title: "Vet Visits",
    href: "/dashboard/visits",
    icon: CalendarDays,
  },
  {
    title: "Offers",
    href: "/dashboard/offers",
    icon: Gift,
  },
  {
    title: "Business Index", // New sidebar item for Business Index
    href: "/dashboard/business-index",
    icon: TrendingUp, // Using the TrendingUp icon
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

const Dashboard: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        showError(error.message);
      } else {
        showSuccess("Logged out successfully!");
        navigate("/login");
      }
    } catch (error: any) {
      showError(error.message);
    }
  };

  const renderContent = () => {
    switch (currentPath) {
      case "/dashboard":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
            <p className="text-muted-foreground">
              Here's an overview of your business operations.
            </p>
            <KpiCards />
            <div className="grid gap-6 md:grid-cols-2">
              <OverviewChart />
              <FarmersDistributionChart />
            </div>
          </div>
        );
      case "/dashboard/farmers":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Farmers Data</h2>
            <p className="text-muted-foreground">
              Manage and view details of your registered pig farmers.
            </p>
            <FarmersTable />
          </div>
        );
      case "/dashboard/pig-records":
        return <PigRecordsPage />;
      case "/dashboard/illness":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Illness Prediction</h2>
            <p className="text-muted-foreground">
              Enter details below to get a prediction on potential pig illnesses.
            </p>
            <IllnessPredictionForm />
          </div>
        );
      case "/dashboard/market":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Market Price Prediction</h2>
            <p className="text-muted-foreground">
              Get insights into market prices for pigs.
            </p>
            <MarketPriceChart />
          </div>
        );
      case "/dashboard/products":
        return <ProductsPage />;
      case "/dashboard/visits":
        return <VetVisitsPage />;
      case "/dashboard/offers":
        return <OffersPage />;
      case "/dashboard/business-index": // New case for Business Index page
        return <BusinessIndexPage />;
      case "/dashboard/settings":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
            <p className="text-muted-foreground">
              Manage your app settings and business model configurations. (Requires backend)
            </p>
          </div>
        );
      default:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Welcome to your Dashboard!</h2>
            <p className="text-muted-foreground">
              Select an option from the sidebar to get started.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6 p-10 pb-16 md:block">
      <div className="flex justify-between items-center space-y-0.5">
        <div className="flex items-center gap-4">
          <img src="/logo.png" alt="App Logo" className="h-10 w-10 object-contain" />
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Assam Piggery App</h2>
            <p className="text-muted-foreground">
              Manage your pig farming business efficiently.
            </p>
          </div>
        </div>
        <Button variant="ghost" onClick={handleLogout} className="flex items-center">
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>
      <Separator className="my-6" />
      <div className="flex flex-col space-y-8 lg:flex-row lg:space-x-12 lg:space-y-0">
        <aside className="-mx-4 lg:w-1/5">
          <SidebarNav items={sidebarNavItems} />
        </aside>
        <div className="flex-1 lg:max-w-4xl">
          {renderContent()}
        </div>
      </div>
      <MadeWithDyad />
    </div>
  );
};

export default Dashboard;