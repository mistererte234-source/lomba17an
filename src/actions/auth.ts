"use server";

import { prisma } from "@/lib/prisma";
import { compare } from "bcryptjs";
import { createToken, setAuthCookie, removeAuthCookie } from "@/lib/auth";
import { loginSchema } from "@/lib/validations";

export async function loginAction(formData: { username: string; password: string }) {
  const parsed = loginSchema.safeParse(formData);
  if (!parsed.success) {
    return { error: "Data tidak valid" };
  }

  const { username, password } = parsed.data;

  const admin = await prisma.admin.findUnique({
    where: { username },
  });

  if (!admin) {
    return { error: "Username atau password salah" };
  }

  const isValid = await compare(password, admin.password);
  if (!isValid) {
    return { error: "Username atau password salah" };
  }

  const token = await createToken(username);
  await setAuthCookie(token);

  return { success: true };
}

export async function logoutAction() {
  await removeAuthCookie();
  return { success: true };
}
