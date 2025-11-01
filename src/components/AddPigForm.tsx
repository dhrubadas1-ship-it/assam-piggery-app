"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { showSuccess, showError } from "@/utils/toast";

interface AddPigFormProps {
  onAddPig: (pig: { id: string; breed: string; birthDate: Date; initialWeight: number; status: string; farmerName: string }) => void;
}

const AddPigForm: React.FC<AddPigFormProps> = ({ onAddPig }) => {
  const [pigId, setPigId] = useState<string>("");
  const [breed, setBreed] = useState<string>("");
  const [birthDate, setBirthDate] = useState<Date | undefined>(undefined);
  const [initialWeight, setInitialWeight] = useState<string>("");
  const [farmerName, setFarmerName] = useState<string>(""); // New state for farmer name
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const parsedWeight = parseFloat(initialWeight);

    if (!pigId || !breed || !birthDate || isNaN(parsedWeight) || parsedWeight <= 0 || !farmerName) {
      showError("Please fill in all fields with valid values.");
      setLoading(false);
      return;
    }

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      onAddPig({
        id: pigId,
        breed,
        birthDate,
        initialWeight: parsedWeight,
        status: "Healthy", // Default status
        farmerName: farmerName, // Include farmer name
      });
      showSuccess("Pig record added successfully!");

      // Clear form
      setPigId("");
      setBreed("");
      setBirthDate(undefined);
      setInitialWeight("");
      setFarmerName(""); // Clear farmer name
    } catch (error) {
      console.error("Error adding pig record:", error);
      showError("Failed to add pig record. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Add New Pig Record</CardTitle>
        <CardDescription>
          Enter details for a new pig to keep track of your livestock.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="pigId">Pig ID</Label>
              <Input
                id="pigId"
                placeholder="e.g., PIG001"
                value={pigId}
                onChange={(e) => setPigId(e.target.value)}
                required
                disabled={loading}
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="breed">Breed</Label>
              <Input
                id="breed"
                placeholder="e.g., Large White"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                required
                disabled={loading}
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="birthDate">Birth Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !birthDate && "text-muted-foreground"
                    )}
                    disabled={loading}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {birthDate ? format(birthDate, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={birthDate}
                    onSelect={setBirthDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="initialWeight">Initial Weight (kg)</Label>
              <Input
                id="initialWeight"
                type="number"
                step="0.1"
                placeholder="e.g., 10.5"
                value={initialWeight}
                onChange={(e) => setInitialWeight(e.target.value)}
                required
                disabled={loading}
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="farmerName">Farmer Name</Label>
              <Input
                id="farmerName"
                placeholder="e.g., Ramesh Singh"
                value={farmerName}
                onChange={(e) => setFarmerName(e.target.value)}
                required
                disabled={loading}
              />
            </div>
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Adding Pig..." : "Add Pig Record"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default AddPigForm;