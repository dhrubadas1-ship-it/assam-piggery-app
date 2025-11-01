"use client";

import React from "react";
import BusinessIndexChart from "@/components/BusinessIndexChart";

const BusinessIndexPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Business Index</h2>
      <p className="text-muted-foreground">
        Track your monthly profit and loss to understand financial trends.
      </p>
      <BusinessIndexChart />
    </div>
  );
};

export default BusinessIndexPage;