import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { listOrders, setOrderStatus } from "@/lib/db";
import { STATUSES, type OrderStatus } from "@/lib/orders";

const denied = () => NextResponse.json({ error: "Sign in first." }, { status: 401 });

export async function GET() {
  if (!(await isAdmin())) return denied();
  try {
    return NextResponse.json({ orders: await listOrders() });
  } catch (err) {
    console.error("order list failed", err);
    return NextResponse.json({ error: "Could not load orders." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  if (!(await isAdmin())) return denied();
  const { key, status } = await req.json().catch(() => ({}));
  if (!STATUSES.includes(status)) return NextResponse.json({ error: "Unknown status." }, { status: 400 });
  try {
    const order = await setOrderStatus(String(key ?? ""), status as OrderStatus);
    return order ? NextResponse.json({ order }) : NextResponse.json({ error: "Order not found." }, { status: 404 });
  } catch (err) {
    console.error("order update failed", err);
    return NextResponse.json({ error: "Could not update the order." }, { status: 500 });
  }
}
