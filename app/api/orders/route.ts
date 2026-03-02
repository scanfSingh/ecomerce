import { NextRequest, NextResponse } from "next/server";
import { getOrdersByEmail, createOrder } from "@/app/actions";

export async function GET(request: NextRequest) {
  const email = request.nextUrl.searchParams.get("email");
  if (!email) {
    return NextResponse.json({ error: "Missing email" }, { status: 400 });
  }
  try {
    const orders = await getOrdersByEmail(email);
    return NextResponse.json({ orders });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, address, items, total } = body;
    if (!name || !email || !address || !Array.isArray(items) || typeof total !== "number") {
      return NextResponse.json(
        { error: "Missing name, email, address, items, or total" },
        { status: 400 }
      );
    }
    const orderId = await createOrder({
      name,
      email,
      address,
      items,
      total,
    });
    return NextResponse.json({ orderId });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
