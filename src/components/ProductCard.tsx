'use client'
import { Product, ProductVariations } from "@/lib/woocommerce";
import { useState } from "react";
import { Card, CardContent } from "./ui/card";
import Image from "next/image";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";
import { Label } from "./ui/label";
import { useCart } from "@/contexts/CartContext";

export function ProductCard({
  product,
  productVariations,
  onAddToCart
}: {
  product: Product;
  productVariations: ProductVariations[];
  onAddToCart: (variationId: string, quantity: string) => void;
}) {
  const [selectedVariation, setSelectedVariation] = useState("");
  const [quantity, setQuantity] = useState("1");
  const { addItem } = useCart();

  const handleAdd = () => {
  if (!selectedVariation) return;

  const variation = productVariations.find(
    v => v.id === Number(selectedVariation)
  );

  if (!variation) return;

  addItem({
    productId: product.id,
    productName: product.name,
    productImage: product.images?.[0]?.src || "",
    variationId: variation.id,
    embalagem: variation.attributes?.[0]?.option || "",
    price: Number(variation.price),
    quantity: Number(quantity),
    total: Number(variation.price) * Number(quantity),
  });

  setSelectedVariation("");
  setQuantity("1");
};

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex gap-4 flex-col">
          <div className="flex flex-row items-center gap-4">
            <Image
              className="rounded-2xl"
              src={product.images?.[0]?.src || "/placeholder.png"}
              width={150}
              height={150}
              alt={product.name}
            />

            <div className="flex-1">
              <p className="font-bold text-2xl">{product.name}</p>
            </div>

            <div className="flex items-end gap-3">
              <div className="w-64">
                <Label htmlFor={`variation-${product.id}`}>
                  Embalagem
                </Label>

                <select
                  id={`variation-${product.id}`}
                  value={selectedVariation}
                  onChange={(e) => setSelectedVariation(e.target.value)}
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm"
                >
                  <option value="">Selecione</option>

                  {productVariations.map((variation) => (
                    <option key={variation.id} value={variation.id}>
                      {variation.attributes?.[0]?.option} — Kz {variation.price}
                    </option>
                  ))}
                </select>
              </div>

              <div className="w-24">
                <Label>Qtd</Label>
                <Input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </div>

              <Button type="button" onClick={handleAdd}>
                <Plus className="h-4 w-4 mr-2" />
                Adicionar
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
