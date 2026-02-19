import api from "@/lib/woocommerce";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const response = await api.get("costumers");
    return NextResponse.json(response.data);
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}
