"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getPrizes() {
  return prisma.prize.findMany({
    include: {
      winner: {
        include: {
          household: {
            select: { houseNumber: true },
          },
        },
      },
    },
    orderBy: { createdAt: "asc" },
  });
}

export async function addPrize(prizeName: string) {
  if (!prizeName.trim()) {
    return { error: "Nama hadiah wajib diisi" };
  }

  await prisma.prize.create({
    data: { prizeName: prizeName.trim() },
  });

  revalidatePath("/admin/doorprize");
  return { success: true };
}

export async function removePrize(id: string) {
  await prisma.prize.delete({ where: { id } });
  revalidatePath("/admin/doorprize");
  return { success: true };
}

export async function drawWinner(prizeId: string) {
  // Get all checked-in participants who haven't won yet
  const eligibleParticipants = await prisma.participant.findMany({
    where: {
      checkedIn: true,
      prize: null,
    },
    include: {
      household: {
        select: { houseNumber: true, headName: true },
      },
    },
  });

  if (eligibleParticipants.length === 0) {
    return { error: "Tidak ada peserta yang eligible untuk doorprize" };
  }

  // Random selection
  const randomIndex = Math.floor(Math.random() * eligibleParticipants.length);
  const winner = eligibleParticipants[randomIndex];

  // Update prize with winner
  await prisma.prize.update({
    where: { id: prizeId },
    data: {
      winnerParticipantId: winner.id,
      wonAt: new Date(),
    },
  });

  revalidatePath("/admin/doorprize");
  return {
    success: true,
    winner: {
      ...winner,
      household: winner.household,
    },
  };
}

export async function resetPrizeWinner(prizeId: string) {
  await prisma.prize.update({
    where: { id: prizeId },
    data: {
      winnerParticipantId: null,
      wonAt: null,
    },
  });

  revalidatePath("/admin/doorprize");
  return { success: true };
}
