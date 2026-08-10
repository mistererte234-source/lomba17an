import { z } from "zod";

export const registrationSchema = z.object({
  houseNumber: z
    .string()
    .min(1, "Nomor rumah wajib diisi")
    .max(10, "Nomor rumah terlalu panjang"),
  headName: z
    .string()
    .min(2, "Nama kepala keluarga minimal 2 karakter")
    .max(100, "Nama terlalu panjang"),
  phone: z
    .string()
    .min(10, "Nomor WhatsApp minimal 10 digit")
    .max(15, "Nomor WhatsApp maksimal 15 digit")
    .regex(/^[\d+\-\s()]+$/, "Format nomor WhatsApp tidak valid"),
  members: z
    .array(
      z.object({
        name: z
          .string()
          .min(2, "Nama anggota minimal 2 karakter")
          .max(100, "Nama terlalu panjang"),
        age: z
          .number({ invalid_type_error: "Umur harus berupa angka" })
          .min(0, "Umur tidak valid")
          .max(120, "Umur tidak valid"),
        gender: z.enum(["L", "P"], {
          required_error: "Jenis kelamin wajib dipilih",
        }),
      })
    )
    .min(1, "Minimal 1 anggota keluarga"),
});

export type RegistrationInput = z.infer<typeof registrationSchema>;

export const loginSchema = z.object({
  username: z.string().min(1, "Username wajib diisi"),
  password: z.string().min(1, "Password wajib diisi"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const eventSettingsSchema = z.object({
  eventName: z.string().min(1, "Nama acara wajib diisi"),
  eventDate: z.string().min(1, "Tanggal acara wajib diisi"),
  eventTime: z.string().min(1, "Jam acara wajib diisi"),
  location: z.string().min(1, "Lokasi wajib diisi"),
});

export type EventSettingsInput = z.infer<typeof eventSettingsSchema>;

export const prizeSchema = z.object({
  prizeName: z.string().min(1, "Nama hadiah wajib diisi"),
});

export type PrizeInput = z.infer<typeof prizeSchema>;

export const participantEditSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  age: z.number().min(0, "Umur tidak valid").max(120, "Umur tidak valid"),
  gender: z.enum(["L", "P"]),
});

export type ParticipantEditInput = z.infer<typeof participantEditSchema>;

export const householdEditSchema = z.object({
  houseNumber: z.string().min(1, "Nomor rumah wajib diisi"),
  headName: z.string().min(2, "Nama minimal 2 karakter"),
  phone: z
    .string()
    .min(10, "Nomor WhatsApp minimal 10 digit")
    .regex(/^[\d+\-\s()]+$/, "Format nomor tidak valid"),
});

export type HouseholdEditInput = z.infer<typeof householdEditSchema>;
