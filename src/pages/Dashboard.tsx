"use client";

import React from "react";
import { useLocation } from "react-router-dom"; // Import useLocation
import { MadeWithDyad } from "@/components/made-with-dyad";
import { SidebarNav } from "@/components/SidebarNav";
import FarmersTable from "@/components/FarmersTable";
import OverviewChart from "@/components/OverviewChart";
import { Separator } from "@/components/ui/separator";
import { PiggyBank, Stethoscope, LineChart, ShoppingBag, CalendarDays, Users, Settings } from "lucide-react";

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
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

const Dashboard: React.FC = () => {
  const location = useLocation(); // Use useLocation hook
  const currentPath = location.pathname; // Get the current path from useLocation

  const renderContent = () => {
    switch (currentPath) { // Use currentPath for switch
      case "/dashboard":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
            <p className="text-muted-foreground">
              Here's an overview of your business operations.
            </p>
            <OverviewChart />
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
      case "/dashboard/illness":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Illness Prediction</h2>
            <p className="text-muted-foreground">
              This section will provide predictions for pig illnesses. (Requires backend)
            </p>
          </div>
        );
      case "/dashboard/market":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Market Price Prediction</h2>
            <p className="text-muted-foreground">
              Get insights into market prices for pigs. (Requires backend)
            </p>
          </div>
        );
      case "/dashboard/products":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Feed & Medicine Store</h2>
            <p className="text-muted-foreground">
              Manage inventory and sales of feed and medicine. (Requires backend)
            </p>
          </div>
        );
      case "/dashboard/visits":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Vet Visit Scheduling</h2>
            <p className="text-muted-foreground">
              Schedule and manage visits for peravets and vets. (Requires backend)
            </p>
          </div>
        );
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
      <div className="space-y-0.5">
        <h2 className="text-2xl font-bold tracking-tight">Assam Piggery App</h2>
        <p className="text-muted-foreground">
          Manage your pig farming business efficiently.
        </p>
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