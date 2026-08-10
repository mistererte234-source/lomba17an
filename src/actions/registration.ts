"use server";

import { prisma } from "@/lib/prisma";
import { registrationSchema } from "@/lib/validations";
import { calculateCategory, generateRegistrationNumber } from "@/lib/utils";
import QRCode from "qrcode";

export async function registerHousehold(formData: {
  houseNumber: string;
  headName: string;
  phone: string;
  members: { name: string; age: number; gender: string }[];
}) {
  const parsed = registrationSchema.safeParse(formData);
  if (!parsed.success) {
    return { error: parsed.error.errors[0]?.message || "Data tidak valid" };
  }

  const { houseNumber, headName, phone, members } = parsed.data;

  // Check duplicate house number
  const existing = await prisma.household.findUnique({
    where: { houseNumber },
  });
  if (existing) {
    return { error: "Nomor rumah sudah terdaftar" };
  }

  // Get next registration number sequence
  const lastParticipant = await prisma.participant.findFirst({
    orderBy: { registrationNumber: "desc" },
  });
  let nextSeq = 1;
  if (lastParticipant) {
    const match = lastParticipant.registrationNumber.match(/GA-(\d+)/);
    if (match) {
      nextSeq = parseInt(match[1]) + 1;
    }
  }

  // Create household with participants
  const household = await prisma.household.create({
    data: {
      houseNumber,
      headName,
      phone,
      participants: {
        create: await Promise.all(
          members.map(async (member, index) => {
            const regNumber = generateRegistrationNumber(nextSeq + index);
            const qrCode = await QRCode.toDataURL(regNumber, {
              width: 300,
              margin: 2,
              color: {
                dark: "#000000",
                light: "#FFFFFF",
              },
            });

            return {
              name: member.name,
              age: member.age,
              gender: member.gender,
              category: calculateCategory(member.age),
              registrationNumber: regNumber,
              qrCode,
            };
          })
        ),
      },
    },
    include: {
      participants: true,
    },
  });

  return { success: true, householdId: household.id };
}
