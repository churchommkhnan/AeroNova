import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.airport.createMany({
    data: [
      { code: "CAI", name: "Cairo International", city: "Cairo" },
      { code: "DXB", name: "Dubai International", city: "Dubai" },
      { code: "LHR", name: "Heathrow", city: "London" },
      { code: "CDG", name: "Charles de Gaulle", city: "Paris" },
      { code: "JFK", name: "John F. Kennedy", city: "New York" },
      { code: "IST", name: "Istanbul Airport", city: "Istanbul" },
      { code: "NRT", name: "Narita", city: "Tokyo" },
      { code: "FCO", name: "Fiumicino", city: "Rome" },
      { code: "SIN", name: "Changi", city: "Singapore" },
      { code: "BKK", name: "Suvarnabhumi", city: "Bangkok" },
    ],
  });

  for (let i = 0; i < 50; i += 1) {
    await prisma.flight.create({
      data: {
        number: `AN-${200 + i}`,
        fromCode: i % 2 === 0 ? "CAI" : "LHR",
        toCode: i % 2 === 0 ? "DXB" : "JFK",
        departureAt: new Date(Date.now() + i * 3600000),
        arrivalAt: new Date(Date.now() + (i + 4) * 3600000),
        duration: "4h 00m",
        stops: i % 3 === 0 ? 1 : 0,
        price: 350 + i * 7,
      },
    });
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
