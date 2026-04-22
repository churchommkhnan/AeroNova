import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_: NextRequest, { params }: { params: Promise<{ userId: string }> }) {
  const { userId } = await params;
  const bookings = await prisma.booking.findMany({ where: { userId }, include: { flight: true } });
  return NextResponse.json({ bookings });
}
