import api, { type Customer } from "@/lib/woocommerce";

export async function getCustomers(page = 1, perPage = 20) {
  const response = await api.get("customers", {
    per_page: perPage,
    page,
  });

  return response.data as Customer[];
}
