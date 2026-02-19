"use client";

import { useCart } from "@/contexts/CartContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function CartSummary() {
  const { items, total, removeItem, clearCart } = useCart();

  if (!items.length) {
    return (
      <Card>
        <CardContent className="p-6 text-center text-muted-foreground">
          Carrinho vazio
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="sticky top-6">
      <CardContent className="p-6 space-y-4">
        <h2 className="text-xl font-bold">Resumo do Pedido</h2>

        <div className="space-y-3 max-h-96 overflow-auto">
          {items.map(item => (
            <div key={item.variationId} className="flex justify-between">
              <div>
                <p className="font-semibold">{item.productName}</p>
                <p className="text-sm text-muted-foreground">
                  {item.embalagem} • {item.quantity}x
                </p>
              </div>

              <div className="text-right">
                <p className="font-bold">Kz {item.total}</p>
                <button
                  className="text-xs text-red-500"
                  onClick={() => removeItem(item.variationId)}
                >
                  remover
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t pt-4 flex justify-between font-bold text-lg">
          <span>Total</span>
          <span>Kz {total}</span>
        </div>

        <Button className="w-full">
          Finalizar Pedido
        </Button>

        <Button variant="outline" className="w-full" onClick={clearCart}>
          Limpar Carrinho
        </Button>
      </CardContent>
    </Card>
  );
}
