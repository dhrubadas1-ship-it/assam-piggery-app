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

    try {
      const response = await fetch("/api/predict_illness", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          temperature: parseFloat(temperature),
          weight: parseFloat(weight),
          feedIntake: parseFloat(feedIntake),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setPredictionResult(data.prediction);
        showSuccess("Prediction generated!");
      } else {
        showError(data.error || "Failed to get prediction from backend.");
        setPredictionResult(data.error || "Error during prediction.");
      }
    } catch (error) {
      console.error("Prediction error:", error);
      showError("Failed to connect to prediction service. Please try again.");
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