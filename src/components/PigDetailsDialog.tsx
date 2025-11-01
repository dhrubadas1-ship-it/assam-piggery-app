"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { showSuccess, showError } from "@/utils/toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface PigRecord {
  id: string;
  breed: string;
  birthDate: Date;
  initialWeight: number;
  status: string;
  farmerName: string;
}

interface PigDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pig: PigRecord | null;
  onSave: (updatedPig: PigRecord) => void;
}

const PigDetailsDialog: React.FC<PigDetailsDialogProps> = ({ open, onOpenChange, pig, onSave }) => {
  const [editedPig, setEditedPig] = useState<PigRecord | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (pig) {
      setEditedPig({ ...pig, birthDate: new Date(pig.birthDate) }); // Ensure birthDate is a Date object
    } else {
      setEditedPig(null);
    }
  }, [pig, open]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (editedPig) {
      const { id, value } = e.target;
      setEditedPig((prev) => (prev ? { ...prev, [id]: value } : null));
    }
  };

  const handleWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (editedPig) {
      const value = parseFloat(e.target.value);
      setEditedPig((prev) => (prev ? { ...prev, initialWeight: isNaN(value) ? 0 : value } : null));
    }
  };

  const handleDateChange = (date: Date | undefined) => {
    if (editedPig && date) {
      setEditedPig((prev) => (prev ? { ...prev, birthDate: date } : null));
    }
  };

  const handleStatusChange = (value: string) => {
    if (editedPig) {
      setEditedPig((prev) => (prev ? { ...prev, status: value } : null));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editedPig) return;

    setLoading(true);
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      onSave(editedPig);
      showSuccess("Pig record updated successfully!");
      onOpenChange(false); // Close dialog on success
    } catch (error) {
      console.error("Error updating pig record:", error);
      showError("Failed to update pig record. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!editedPig) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Pig Record</DialogTitle>
          <DialogDescription>
            Make changes to the pig's details here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="id" className="text-right">
              ID
            </Label>
            <Input id="id" value={editedPig.id} className="col-span-3" disabled />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="breed" className="text-right">
              Breed
            </Label>
            <Input
              id="breed"
              value={editedPig.breed}
              onChange={handleChange}
              className="col-span-3"
              disabled={loading}
              required
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="birthDate" className="text-right">
              Birth Date
            </Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "col-span-3 justify-start text-left font-normal",
                    !editedPig.birthDate && "text-muted-foreground"
                  )}
                  disabled={loading}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {editedPig.birthDate ? format(editedPig.birthDate, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={editedPig.birthDate}
                  onSelect={handleDateChange}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="initialWeight" className="text-right">
              Weight (kg)
            </Label>
            <Input
              id="initialWeight"
              type="number"
              step="0.1"
              value={editedPig.initialWeight}
              onChange={handleWeightChange}
              className="col-span-3"
              disabled={loading}
              required
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="farmerName" className="text-right">
              Farmer
            </Label>
            <Input
              id="farmerName"
              value={editedPig.farmerName}
              onChange={handleChange}
              className="col-span-3"
              disabled={loading}
              required
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="status" className="text-right">
              Status
            </Label>
            <Select value={editedPig.status} onValueChange={handleStatusChange} disabled={loading}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Healthy">Healthy</SelectItem>
                <SelectItem value="Vaccinated">Vaccinated</SelectItem>
                <SelectItem value="Sick">Sick</SelectItem>
                <SelectItem value="Under Observation">Under Observation</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default PigDetailsDialog;