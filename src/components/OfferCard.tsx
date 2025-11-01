"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format, isPast } from "date-fns";

interface OfferCardProps {
  offer: {
    id: string;
    title: string;
    description: string;
    discountPercentage: number;
    validUntil: Date;
  };
}

const OfferCard: React.FC<OfferCardProps> = ({ offer }) => {
  const expired = isPast(offer.validUntil);
  const statusVariant = expired ? "destructive" : "default";
  const statusText = expired ? "Expired" : "Active";

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{offer.title}</CardTitle>
          <Badge variant={statusVariant}>{statusText}</Badge>
        </div>
        <CardDescription>{offer.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between">
        <div className="mb-2">
          <p className="text-lg font-semibold text-primary">{offer.discountPercentage}% OFF</p>
          <p className="text-sm text-muted-foreground">Valid until: {format(offer.validUntil, "PPP")}</p>
        </div>
        <p className="text-xs text-muted-foreground">Offer ID: {offer.id}</p>
      </CardContent>
    </Card>
  );
};

export default OfferCard;