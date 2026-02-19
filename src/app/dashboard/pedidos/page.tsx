import { getOrders } from "@/services/woocommerce/orders"
import { Badge } from "@/components/ui/badge"

export default async function OrdersPage() {

  const statusColors: Record<string, string> = {
    completed: "bg-green-500",
    processing: "bg-blue-500",
    pending: "bg-yellow-500",
    cancelled: "bg-red-500",
  };

  const orders = await getOrders()

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Orders</h1>

      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="px-4 py-3 text-left">Order</th>
            <th className="px-4 py-3 text-left">Customer</th>
            <th className="px-4 py-3 text-left">Date</th>
            <th className="px-4 py-3 text-right">Total</th>
            <th className="px-4 py-3 text-left">Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b">
              <td className="px-4 py-3">#{order.id}</td>
              <td className="px-4 py-3">
                {order.billing.first_name} {order.billing.last_name}
              </td>
              <td className="px-4 py-3">
                {new Date(order.date_created).toLocaleDateString()}
              </td>
              <td className="px-4 py-3 text-right">
                {order.currency} {order.total}
              </td>
              <td className="px-4 py-3">
                <Badge className={`capitalize ${statusColors[order.status]}`}>{order.status}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

