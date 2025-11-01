"use client";

import React, { useEffect, useState } from "react";
import Papa from "papaparse";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

interface DistrictData {
  name: string;
  value: number;
}

// Define a set of colors for the pie chart segments
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28DFF", "#FF6F61", "#6B5B95", "#83A6ED", "#8DD1E1", "#82CA9D"];

const FarmersDistributionChart: React.FC = () => {
  const [data, setData] = useState<DistrictData[]>([]);

  useEffect(() => {
    fetch("/src/data/Piggery_CSS.csv")
      .then((response) => response.text())
      .then((csvText) => {
        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            // Assuming the CSV has a column named 'District'
            const farmersData = results.data as { District?: string }[];
            const districtCounts: { [key: string]: number } = {};

            farmersData.forEach((farmer) => {
              if (farmer.District) {
                districtCounts[farmer.District] = (districtCounts[farmer.District] || 0) + 1;
              }
            });

            const chartData: DistrictData[] = Object.entries(districtCounts).map(([district, count]) => ({
              name: district,
              value: count,
            }));
            setData(chartData);
          },
        });
      })
      .catch((error) => {
        console.error("Error fetching or parsing CSV for farmer distribution chart:", error);
      });
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Farmers Distribution by District</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                // Display district name and percentage on the pie slices
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default FarmersDistributionChart;