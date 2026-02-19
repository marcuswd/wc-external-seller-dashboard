import api, { type Product } from "@/lib/woocommerce"

export async function getProducts() {
  const response = await api.get("products")

  return response.data as Product[]
}

