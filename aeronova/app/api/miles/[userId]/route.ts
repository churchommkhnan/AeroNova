import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_: NextRequest, { params }: { params: Promise<{ userId: string }> }) {
  const { userId } = await params;
  const history = await prisma.loyaltyMile.findMany({ where: { userId }, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ history });
}
