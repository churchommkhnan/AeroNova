import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ sessionId: "demo_session", url: "/booking?status=paid" });
}
