import api, { type Order } from "@/lib/woocommerce"

export async function getOrders() {
  const response = await api.get("orders")

  return response.data as Order[]
}

