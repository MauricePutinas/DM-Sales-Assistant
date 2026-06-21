// Seed-Skript: füllt die Datenbank mit Demo-Daten.
// Ausführen mit: npm run db:seed
// (Pfad bewusst relativ, damit tsx ohne Alias-Auflösung läuft.)

import { PrismaClient } from "@prisma/client";
import { seedDatabase } from "../lib/seedData";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seede Demo-Daten …");
  const result = await seedDatabase(prisma);
  console.log("✅ Fertig:", result);
}

main()
  .catch((e) => {
    console.error("❌ Seed fehlgeschlagen:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
