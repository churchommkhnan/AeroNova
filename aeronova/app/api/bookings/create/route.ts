import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const booking = await prisma.booking.create({
    data: {
      userId: body.userId,
      flightId: body.flightId,
      status: "CONFIRMED",
      totalPrice: Number(body.totalPrice ?? 0),
    },
  });
  return NextResponse.json({ booking });
}
