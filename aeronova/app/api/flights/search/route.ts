import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST() {
  const flights = await prisma.flight.findMany({ take: 25, orderBy: { departureAt: "asc" } });
  return NextResponse.json({ flights });
}
