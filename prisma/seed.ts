import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Seed admin
  const hashedPassword = await hash("admin123", 12);
  await prisma.admin.upsert({
    where: { username: "admin" },
    update: {},
    create: {
      username: "admin",
      password: hashedPassword,
    },
  });

  // Seed event settings
  await prisma.eventSettings.upsert({
    where: { id: "main" },
    update: {},
    create: {
      id: "main",
      eventName: "HUT RI KE-81 Griya Airlangga",
      eventDate: "2026-08-17",
      eventTime: "08:00",
      location: "Lapangan Griya Airlangga",
    },
  });

  console.log("✅ Seed complete: admin (admin/admin123) + event settings");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
