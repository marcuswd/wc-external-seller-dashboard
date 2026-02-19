export type WooOrder = {
  id: number
  number: string
  status: string
  total: string
  date_created: string
  billing: {
    first_name: string
    last_name: string
  }
  line_items: {
    id: number
    quantity: number
  }[]
}
