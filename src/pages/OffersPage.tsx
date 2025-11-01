"use client";

import React, { useState } from "react";
import AddOfferForm from "@/components/AddOfferForm";
import OfferCard from "@/components/OfferCard";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Offer {
  id: string;
  title: string;
  description: string;
  discountPercentage: number;
  validUntil: Date;
}

const OffersPage: React.FC = () => {
  const [offers, setOffers] = useState<Offer[]>([
    { id: "OFF001", title: "Early Bird Discount", description: "Get 10% off on all feed purchases for the next month.", discountPercentage: 10, validUntil: new Date("2024-12-31") },
    { id: "OFF002", title: "Bulk Purchase Bonus", description: "Buy 50kg+ feed and get an additional 5% discount.", discountPercentage: 5, validUntil: new Date("2024-11-15") },
    { id: "OFF003", title: "Expired Offer Example", description: "This offer has already passed its validity date.", discountPercentage: 20, validUntil: new Date("2023-06-01") },
  ]);

  const handleAddOffer = (newOfferData: { title: string; description: string; discountPercentage: number; validUntil: Date }) => {
    const newOffer: Offer = {
      id: `OFF${Date.now().toString().slice(-5)}`, // Simple unique ID
      ...newOfferData,
    };
    setOffers((prevOffers) => [...prevOffers, newOffer].sort((a, b) => a.validUntil.getTime() - b.validUntil.getTime()));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Manage Offers</h2>
      <p className="text-muted-foreground">
        Create and manage special offers and promotions for your farmers.
      </p>
      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        <div className="lg:col-span-1 xl:col-span-1">
          <AddOfferForm onAddOffer={handleAddOffer} />
        </div>
        <div className="lg:col-span-1 xl:col-span-2">
          <h3 className="text-xl font-semibold mb-4">Current Offers</h3>
          {offers.length === 0 ? (
            <p className="text-muted-foreground">No offers created yet.</p>
          ) : (
            <ScrollArea className="h-[500px] w-full rounded-md border p-4">
              <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                {offers.map((offer) => (
                  <OfferCard key={offer.id} offer={offer} />
                ))}
              </div>
            </ScrollArea>
          )}
        </div>
      </div>
    </div>
  );
};

export default OffersPage;