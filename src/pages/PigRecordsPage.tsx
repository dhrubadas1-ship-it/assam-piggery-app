"use client";

import React, { useState } from "react";
import AddPigForm from "@/components/AddPigForm";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { format } from "date-fns";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button"; // Import Button
import { Edit } from "lucide-react"; // Import Edit icon
import PigDetailsDialog from "@/components/PigDetailsDialog"; // Import the new dialog component

interface PigRecord {
  id: string;
  breed: string;
  birthDate: Date;
  initialWeight: number;
  status: string;
  farmerName: string;
}

const PigRecordsPage: React.FC = () => {
  const [pigRecords, setPigRecords] = useState<PigRecord[]>([
    { id: "PIG001", breed: "Large White", birthDate: new Date("2023-01-15"), initialWeight: 12.5, status: "Healthy", farmerName: "Ramesh Singh" },
    { id: "PIG002", breed: "Duroc", birthDate: new Date("2023-02-20"), initialWeight: 10.2, status: "Healthy", farmerName: "Priya Sharma" },
    { id: "PIG003", breed: "Landrace", birthDate: new Date("2023-03-10"), initialWeight: 11.8, status: "Vaccinated", farmerName: "Amit Kumar" },
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedPig, setSelectedPig] = useState<PigRecord | null>(null);

  const handleAddPig = (newPigData: { id: string; breed: string; birthDate: Date; initialWeight: number; status: string; farmerName: string }) => {
    setPigRecords((prevRecords) => [...prevRecords, newPigData].sort((a, b) => a.birthDate.getTime() - b.birthDate.getTime()));
  };

  const handleEditClick = (pig: PigRecord) => {
    setSelectedPig(pig);
    setIsDialogOpen(true);
  };

  const handleSavePig = (updatedPig: PigRecord) => {
    setPigRecords((prevRecords) =>
      prevRecords.map((pig) => (pig.id === updatedPig.id ? updatedPig : pig))
    );
    setSelectedPig(null);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Pig Records Management</h2>
      <p className="text-muted-foreground">
        Keep detailed records of individual pigs in your farm.
      </p>
      <div className="grid gap-6 lg:grid-cols-2">
        <AddPigForm onAddPig={handleAddPig} />
        <Card>
          <CardHeader>
            <CardTitle>Current Pig Inventory</CardTitle>
            <CardDescription>
              A list of all registered pigs and their details.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {pigRecords.length === 0 ? (
              <p className="text-muted-foreground">No pig records added yet.</p>
            ) : (
              <ScrollArea className="h-[400px] w-full rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Breed</TableHead>
                      <TableHead>Birth Date</TableHead>
                      <TableHead>Initial Weight (kg)</TableHead>
                      <TableHead>Farmer Name</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead> {/* New TableHead for actions */}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pigRecords.map((pig) => (
                      <TableRow key={pig.id}>
                        <TableCell className="font-medium">{pig.id}</TableCell>
                        <TableCell>{pig.breed}</TableCell>
                        <TableCell>{format(pig.birthDate, "PPP")}</TableCell>
                        <TableCell>{pig.initialWeight.toFixed(1)}</TableCell>
                        <TableCell>{pig.farmerName}</TableCell>
                        <TableCell>
                          <Badge variant={pig.status === "Healthy" ? "default" : pig.status === "Vaccinated" ? "secondary" : "destructive"}>
                            {pig.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" onClick={() => handleEditClick(pig)}>
                            <Edit className="h-4 w-4" />
                            <span className="sr-only">Edit {pig.id}</span>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            )}
          </CardContent>
        </Card>
      </div>
      <PigDetailsDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        pig={selectedPig}
        onSave={handleSavePig}
      />
    </div>
  );
};

export default PigRecordsPage;