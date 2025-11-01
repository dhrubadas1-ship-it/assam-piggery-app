"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { showSuccess, showError } from "@/utils/toast";

interface AddOfferFormProps {
  onAddOffer: (offer: { title: string; description: string; discountPercentage: number; validUntil: Date }) => void;
}

const AddOfferForm: React.FC<AddOfferFormProps> = ({ onAddOffer }) => {
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [discountPercentage, setDiscountPercentage] = useState<string>("");
  const [validUntil, setValidUntil] = useState<Date | undefined>(undefined);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const parsedDiscount = parseFloat(discountPercentage);

    if (!title || !description || isNaN(parsedDiscount) || parsedDiscount <= 0 || parsedDiscount > 100 || !validUntil) {
      showError("Please fill in all fields with valid values. Discount must be between 1 and 100.");
      setLoading(false);
      return;
    }

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      onAddOffer({ title, description, discountPercentage: parsedDiscount, validUntil });
      showSuccess("Offer added successfully!");

      // Clear form
      setTitle("");
      setDescription("");
      setDiscountPercentage("");
      setValidUntil(undefined);

    } catch (error) {
      console.error("Error adding offer:", error);
      showError("Failed to add offer. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Create New Offer</CardTitle>
        <CardDescription>
          Design special promotions for your farmers.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="offerTitle">Offer Title</Label>
              <Input
                id="offerTitle"
                placeholder="e.g., Monsoon Discount"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                disabled={loading}
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Details about the offer..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                disabled={loading}
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="discountPercentage">Discount Percentage (%)</Label>
              <Input
                id="discountPercentage"
                type="number"
                step="1"
                min="1"
                max="100"
                placeholder="e.g., 10"
                value={discountPercentage}
                onChange={(e) => setDiscountPercentage(e.target.value)}
                required
                disabled={loading}
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="validUntil">Valid Until</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !validUntil && "text-muted-foreground"
                    )}
                    disabled={loading}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {validUntil ? format(validUntil, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={validUntil}
                    onSelect={setValidUntil}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Creating Offer..." : "Create Offer"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default AddOfferForm;