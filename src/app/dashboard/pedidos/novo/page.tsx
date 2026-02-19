'use client'
import { ProductCard } from "@/components/ProductCard";
import { Customer, Product, ProductVariations } from "@/lib/woocommerce";
import { useEffect, useState } from "react";
import { CartProvider } from "@/contexts/CartContext";
import { CartSummary } from "@/components/CartSummary";


export default function Page() {
  const [clientes, setClientes] = useState<Customer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [variations, setVariations] = useState<ProductVariations[][]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const fetchData = async () => {
    try {
      const costumersResponse = await fetch("/api/woocommerce/costumers");
      const costumersData = await costumersResponse.json();

      const productsResponse = await fetch("/api/woocommerce/products");
      const productsData = await productsResponse.json();

      setClientes(costumersData);
      setProducts(productsData);

      const variationsData = await Promise.all(
        productsData.map((product: Product) =>
          fetch(`/api/woocommerce/products/${product.id}/variations`)
            .then(res => res.json())
        )
      );

      setVariations(variationsData);

    } catch (error) {
      console.error("Erro:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, []);


  useEffect(() => {
    const fetchData = async () => {
      try {
        const costumersResponse = await fetch("/api/woocommerce/costumers");
        const costumersData = await costumersResponse.json();

        const productsResponse = await fetch("/api/woocommerce/products");
        const productsData = await productsResponse.json();

        setClientes(costumersData);
        setProducts(productsData);
      } catch (error) {
        console.error("Erro:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Carregando...</div>;

  return (
    <CartProvider>
      <div className="space-y-6">
        <div className="w-full">
          <h1 className="text-3xl font-bold">Novo Pedido</h1>
        </div>

        <div className="flex gap-6 justify-between">
          <div className="space-y-6 w-8/12">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                productVariations={variations[index] || []}
                onAddToCart={(variationId, quantity) => {
                  console.log("Add:", variationId, quantity);
                }}
              />
            ))}
          </div>

          <div className="w-4/12">
            <CartSummary />
          </div>
        </div>


      </div>
    </CartProvider>
  );
}
