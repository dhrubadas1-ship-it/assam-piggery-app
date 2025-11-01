"use client";

import React, { useState } from "react";
import VetVisitForm from "@/components/VetVisitForm";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { format } from "date-fns";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";

interface VetVisit {
  id: string;
  date: Date;
  time: string;
  farmerName: string;
  notes: string;
}

const VetVisitsPage: React.FC = () => {
  const [visits, setVisits] = useState<VetVisit[]>([]);

  const handleAddVisit = (newVisitData: { date: Date; time: string; farmerName: string; notes: string }) => {
    const newVisit: VetVisit = {
      id: Date.now().toString(), // Simple unique ID for now
      ...newVisitData,
    };
    setVisits((prevVisits) => [...prevVisits, newVisit].sort((a, b) => a.date.getTime() - b.date.getTime()));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Vet Visit Scheduling</h2>
      <p className="text-muted-foreground">
        Schedule and manage visits for peravets and vets.
      </p>
      <div className="grid gap-6 lg:grid-cols-2">
        <VetVisitForm onAddVisit={handleAddVisit} />
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Visits</CardTitle>
            <CardDescription>
              A list of all scheduled veterinary visits.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {visits.length === 0 ? (
              <p className="text-muted-foreground">No visits scheduled yet.</p>
            ) : (
              <ScrollArea className="h-[400px] w-full rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Time</TableHead>
                      <TableHead>Farmer</TableHead>
                      <TableHead>Notes</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {visits.map((visit) => (
                      <TableRow key={visit.id}>
                        <TableCell>{format(visit.date, "PPP")}</TableCell>
                        <TableCell>{visit.time}</TableCell>
                        <TableCell>{visit.farmerName}</TableCell>
                        <TableCell className="max-w-[200px] truncate">{visit.notes || "-"}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VetVisitsPage;