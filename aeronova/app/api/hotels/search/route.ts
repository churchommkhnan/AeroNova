import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST() {
  const hotels = await prisma.hotel.findMany({ take: 30, include: { rooms: true } });
  return NextResponse.json({ hotels });
}
