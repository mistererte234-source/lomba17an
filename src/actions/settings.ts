"use server";

import { prisma } from "@/lib/prisma";
import { eventSettingsSchema } from "@/lib/validations";

export async function getEventSettings() {
  let settings = await prisma.eventSettings.findUnique({
    where: { id: "main" },
  });

  if (!settings) {
    settings = await prisma.eventSettings.create({
      data: {
        id: "main",
        eventName: "HUT RI KE-81 Griya Airlangga",
        eventDate: "2026-08-17",
        eventTime: "08:00",
        location: "Lapangan Griya Airlangga",
      },
    });
  }

  return settings;
}

export async function updateEventSettings(formData: {
  eventName: string;
  eventDate: string;
  eventTime: string;
  location: string;
}) {
  const parsed = eventSettingsSchema.safeParse(formData);
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message || "Data tidak valid" };
  }

  const settings = await prisma.eventSettings.upsert({
    where: { id: "main" },
    update: parsed.data,
    create: {
      id: "main",
      ...parsed.data,
    },
  });

  return { success: true, settings };
}
