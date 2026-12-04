import { prisma } from "../src/config/database.js";

async function main() {
  // Development-only seed records (replace passwordHash when auth is added in Phase 4)
  await prisma.user.upsert({
    where: { phone: "9999999999" },
    update: {},
    create: {
      name: "Dev Admin",
      phone: "9999999999",
      passwordHash: "DEV_PLACEHOLDER_HASH",
      role: "ADMIN",
      isActive: true,
    },
  });

  const existingCustomer = await prisma.customer.findFirst({
    where: { internalName: "Sample Customer" },
  });

  if (!existingCustomer) {
    await prisma.customer.create({
      data: {
        name: "Acme Traders",
        internalName: "Sample Customer",
        phone: "9876543210",
        isActive: true,
      },
    });
  }

  const existingService = await prisma.service.findFirst({
    where: { name: "Consultation" },
  });

  if (!existingService) {
    await prisma.service.create({
      data: {
        name: "Consultation",
        price: "500.00",
        unit: "hour",
        isActive: true,
      },
    });
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
