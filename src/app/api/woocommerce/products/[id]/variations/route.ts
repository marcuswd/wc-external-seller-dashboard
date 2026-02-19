import api from "@/lib/woocommerce";
import { NextResponse } from "next/server";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
  try {
    const res = await api.get(`products/${id}/variations`);
    return NextResponse.json(res.data);
  } catch (error) {
    return NextResponse.json(error, { status: 500 });
  }
}
