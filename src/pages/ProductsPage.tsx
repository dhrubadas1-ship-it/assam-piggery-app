"use client";

import React, { useState } from "react";
import ProductCard from "@/components/ProductCard";
import AddProductForm from "@/components/AddProductForm";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
}

const ProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([
    { id: "P001", name: "Pig Starter Feed", description: "High protein feed for young pigs.", price: 1250.00, stock: 30 },
    { id: "P002", name: "Growth Finisher Feed", description: "Balanced nutrition for growing pigs.", price: 1100.00, stock: 25 },
    { id: "M001", name: "Deworming Solution", description: "Broad-spectrum dewormer for pigs.", price: 350.00, stock: 15 },
    { id: "M002", name: "Vitamin Supplement", description: "Essential vitamins for overall health.", price: 280.00, stock: 5 },
  ]);

  const handleAddProduct = (newProductData: { name: string; description: string; price: number; stock: number }) => {
    const newProduct: Product = {
      id: `P${Date.now().toString().slice(-5)}`, // Simple unique ID
      ...newProductData,
    };
    setProducts((prevProducts) => [...prevProducts, newProduct]);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Feed & Medicine Store</h2>
      <p className="text-muted-foreground">
        Manage your inventory of feed and medicine products.
      </p>
      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        <div className="lg:col-span-1 xl:col-span-1">
          <AddProductForm onAddProduct={handleAddProduct} />
        </div>
        <div className="lg:col-span-1 xl:col-span-2">
          <h3 className="text-xl font-semibold mb-4">Current Products</h3>
          {products.length === 0 ? (
            <p className="text-muted-foreground">No products added yet.</p>
          ) : (
            <ScrollArea className="h-[500px] w-full rounded-md border p-4">
              <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </ScrollArea>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;