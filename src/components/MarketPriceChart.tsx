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
  { name: "Jan", price: 150, demand: 120 },
  { name: "Feb", price: 155, demand: 130 },
  { name: "Mar", price: 160, demand: 140 },
  { name: "Apr", price: 158, demand: 135 },
  { name: "May", price: 165, demand: 145 },
  { name: "Jun", price: 170, demand: 150 },
  { name: "Jul", price: 168, demand: 148 },
  { name: "Aug", price: 175, demand: 155 },
  { name: "Sep", price: 180, demand: 160 },
  { name: "Oct", price: 178, demand: 158 },
  { name: "Nov", price: 185, demand: 165 },
  { name: "Dec", price: 190, demand: 170 },
];

const MarketPriceChart: React.FC = () => {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Monthly Market Price & Demand</CardTitle>
        <CardDescription>
          Simulated market price and demand trends for pigs.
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
              <Line type="monotone" dataKey="price" stroke="#8884d8" activeDot={{ r: 8 }} name="Price (INR/kg)" />
              <Line type="monotone" dataKey="demand" stroke="#82ca9d" name="Demand Index" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketPriceChart;