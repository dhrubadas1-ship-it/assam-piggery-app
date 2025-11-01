"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, PiggyBank, ShoppingBag, CalendarDays } from "lucide-react";
import Papa from "papaparse";

interface KpiCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  description: string;
}

const KpiCard: React.FC<KpiCardProps> = ({ title, value, icon: Icon, description }) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p className="text-xs text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);

const KpiCards: React.FC = () => {
  const [totalFarmers, setTotalFarmers] = useState<number>(0);

  useEffect(() => {
    fetch("/src/data/Piggery_CSS.csv")
      .then((response) => response.text())
      .then((csvText) => {
        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            setTotalFarmers(results.data.length);
          },
        });
      })
      .catch((error) => {
        console.error("Error fetching or parsing CSV for KPI:", error);
      });
  }, []);

  // Placeholder data for other KPIs - these would ideally come from a backend or global state
  const totalPigs = 150; // Example value
  const totalProducts = 12; // Example value
  const upcomingVisits = 3; // Example value

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <KpiCard
        title="Total Farmers"
        value={totalFarmers}
        icon={Users}
        description="Registered pig farmers"
      />
      <KpiCard
        title="Total Pigs"
        value={totalPigs}
        icon={PiggyBank}
        description="Pigs currently in records"
      />
      <KpiCard
        title="Total Products"
        value={totalProducts}
        icon={ShoppingBag}
        description="Feed & medicine items"
      />
      <KpiCard
        title="Upcoming Vet Visits"
        value={upcomingVisits}
        icon={CalendarDays}
        description="Visits scheduled for this week"
      />
    </div>
  );
};

export default KpiCards;