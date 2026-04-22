import { NextRequest, NextResponse } from "next/server";

export async function GET(_: NextRequest, { params }: { params: Promise<{ flightNumber: string }> }) {
  const { flightNumber } = await params;
  return NextResponse.json({
    flightNumber,
    status: "On Time",
    altitude: "35000 ft",
    speed: "850 km/h",
    eta: "13:20",
    gate: "B12",
    position: { lat: 27.24, lng: 45.18 },
  });
}
