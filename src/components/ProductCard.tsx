"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
  };
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const stockVariant = product.stock > 10 ? "default" : product.stock > 0 ? "secondary" : "destructive";
  const stockText = product.stock > 0 ? `${product.stock} in stock` : "Out of stock";

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>{product.name}</CardTitle>
        <CardDescription>{product.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <span className="text-lg font-semibold">₹{product.price.toFixed(2)}</span>
          <Badge variant={stockVariant}>{stockText}</Badge>
        </div>
        <p className="text-sm text-muted-foreground">Product ID: {product.id}</p>
      </CardContent>
    </Card>
  );
};

export default ProductCard;