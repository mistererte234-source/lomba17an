"use server";

import { prisma } from "@/lib/prisma";
import { calculateCategory } from "@/lib/utils";
import { revalidatePath } from "next/cache";

export async function getDashboardStats() {
  const [
    totalHouseholds,
    totalParticipants,
    totalAnak,
    totalRemaja,
    totalDewasa,
    totalLansia,
    totalCheckedIn,
  ] = await Promise.all([
    prisma.household.count(),
    prisma.participant.count(),
    prisma.participant.count({ where: { category: "Anak" } }),
    prisma.participant.count({ where: { category: "Remaja" } }),
    prisma.participant.count({ where: { category: "Dewasa" } }),
    prisma.participant.count({ where: { category: "Lansia" } }),
    prisma.participant.count({ where: { checkedIn: true } }),
  ]);

  return {
    totalHouseholds,
    totalParticipants,
    totalAnak,
    totalRemaja,
    totalDewasa,
    totalLansia,
    totalCheckedIn,
  };
}

export async function getHouseholds(search?: string) {
  const where = search
    ? {
        OR: [
          { houseNumber: { contains: search } },
          { headName: { contains: search } },
          { phone: { contains: search } },
        ],
      }
    : {};

  return prisma.household.findMany({
    where,
    include: {
      participants: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getHouseholdById(id: string) {
  return prisma.household.findUnique({
    where: { id },
    include: { participants: true },
  });
}

export async function updateHousehold(
  id: string,
  data: { houseNumber: string; headName: string; phone: string }
) {
  // Check duplicate house number (excluding current)
  const existing = await prisma.household.findFirst({
    where: {
      houseNumber: data.houseNumber,
      NOT: { id },
    },
  });
  if (existing) {
    return { error: "Nomor rumah sudah digunakan" };
  }

  await prisma.household.update({
    where: { id },
    data,
  });

  revalidatePath("/admin/households");
  return { success: true };
}

export async function deleteHousehold(id: string) {
  await prisma.household.delete({ where: { id } });
  revalidatePath("/admin/households");
  return { success: true };
}

export async function getParticipants(search?: string, category?: string) {
  const where: Record<string, unknown> = {};

  if (search) {
    where.OR = [
      { name: { contains: search } },
      { registrationNumber: { contains: search } },
      { household: { houseNumber: { contains: search } } },
    ];
  }

  if (category && category !== "all") {
    where.category = category;
  }

  return prisma.participant.findMany({
    where,
    include: {
      household: {
        select: {
          houseNumber: true,
          headName: true,
          phone: true,
        },
      },
    },
    orderBy: { registrationNumber: "asc" },
  });
}

export async function updateParticipant(
  id: string,
  data: { name: string; age: number; gender: string }
) {
  await prisma.participant.update({
    where: { id },
    data: {
      ...data,
      category: calculateCategory(data.age),
    },
  });

  revalidatePath("/admin/participants");
  return { success: true };
}

export async function deleteParticipant(id: string) {
  await prisma.participant.delete({ where: { id } });
  revalidatePath("/admin/participants");
  return { success: true };
}

export async function checkinParticipant(registrationNumber: string) {
  const participant = await prisma.participant.findUnique({
    where: { registrationNumber },
    include: {
      household: {
        select: { houseNumber: true, headName: true },
      },
    },
  });

  if (!participant) {
    return { error: "Peserta tidak ditemukan" };
  }

  if (participant.checkedIn) {
    return {
      error: "Peserta sudah check-in sebelumnya",
      participant,
      alreadyCheckedIn: true,
    };
  }

  const updated = await prisma.participant.update({
    where: { registrationNumber },
    data: {
      checkedIn: true,
      checkInTime: new Date(),
    },
    include: {
      household: {
        select: { houseNumber: true, headName: true },
      },
    },
  });

  revalidatePath("/admin/checkin");
  revalidatePath("/admin");
  return { success: true, participant: updated };
}

export async function searchParticipantForCheckin(query: string) {
  if (!query || query.length < 2) return [];

  return prisma.participant.findMany({
    where: {
      OR: [
        { name: { contains: query } },
        { registrationNumber: { contains: query.toUpperCase() } },
      ],
    },
    include: {
      household: {
        select: { houseNumber: true, headName: true },
      },
    },
    take: 10,
  });
}
