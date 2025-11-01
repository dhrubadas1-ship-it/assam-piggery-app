"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { showSuccess, showError } from "@/utils/toast";

const IllnessPredictionForm: React.FC = () => {
  const [temperature, setTemperature] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [feedIntake, setFeedIntake] = useState<string>("");
  const [predictionResult, setPredictionResult] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setPredictionResult(null); // Clear previous result

    // In a real application, you would send this data to a backend API
    // For now, we'll simulate a prediction
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Basic placeholder logic for demonstration
      const tempNum = parseFloat(temperature);
      const weightNum = parseFloat(weight);
      const feedNum = parseFloat(feedIntake);

      if (isNaN(tempNum) || isNaN(weightNum) || isNaN(feedNum)) {
        showError("Please enter valid numbers for all fields.");
        setPredictionResult("Invalid input. Please check your values.");
      } else if (tempNum > 39.5 || weightNum < 10 || feedNum < 0.5) {
        setPredictionResult("High probability of illness. Consider veterinary check-up.");
        showSuccess("Prediction generated!");
      } else {
        setPredictionResult("Low probability of illness. Pig appears healthy.");
        showSuccess("Prediction generated!");
      }
    } catch (error) {
      console.error("Prediction error:", error);
      showError("Failed to get prediction. Please try again.");
      setPredictionResult("Error during prediction.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Illness Prediction</CardTitle>
        <CardDescription>
          Enter the pig's current health metrics to get an illness prediction.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="temperature">Temperature (°C)</Label>
              <Input
                id="temperature"
                type="number"
                step="0.1"
                placeholder="e.g., 38.5"
                value={temperature}
                onChange={(e) => setTemperature(e.target.value)}
                required
                disabled={loading}
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                step="0.1"
                placeholder="e.g., 25.0"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                required
                disabled={loading}
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="feedIntake">Daily Feed Intake (kg)</Label>
              <Input
                id="feedIntake"
                type="number"
                step="0.1"
                placeholder="e.g., 1.5"
                value={feedIntake}
                onChange={(e) => setFeedIntake(e.target.value)}
                required
                disabled={loading}
              />
            </div>
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Predicting..." : "Get Prediction"}
          </Button>
        </form>

        {predictionResult && (
          <div className="mt-6 p-4 border rounded-md bg-gray-50 dark:bg-gray-800">
            <h3 className="font-semibold text-lg mb-2">Prediction Result:</h3>
            <p className="text-gray-700 dark:text-gray-300">{predictionResult}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default IllnessPredictionForm;