"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { name: "Jan", profit: 40000, loss: 24000 },
  { name: "Feb", profit: 30000, loss: 13980 },
  { name: "Mar", profit: 50000, loss: 9800 },
  { name: "Apr", profit: 45000, loss: 39080 },
  { name: "May", profit: 60000, loss: 48000 },
  { name: "Jun", profit: 55000, loss: 38000 },
  { name: "Jul", profit: 70000, loss: 43000 },
  { name: "Aug", profit: 65000, loss: 35000 },
  { name: "Sep", profit: 75000, loss: 40000 },
  { name: "Oct", profit: 80000, loss: 42000 },
  { name: "Nov", profit: 72000, loss: 30000 },
  { name: "Dec", profit: 85000, loss: 28000 },
];

const BusinessIndexChart: React.FC = () => {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Monthly Profit & Loss</CardTitle>
        <CardDescription>
          Overview of business financial performance over the last year.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="profit" stroke="#82ca9d" activeDot={{ r: 8 }} name="Profit (INR)" />
              <Line type="monotone" dataKey="loss" stroke="#ff7300" name="Loss (INR)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default BusinessIndexChart;