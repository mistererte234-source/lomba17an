import { prisma } from "@/lib/prisma";
import { LandingClient } from "@/components/landing-client";

export default async function LandingPage() {
  const settings = await prisma.eventSettings.findFirst();
  return <LandingClient settings={settings} />;
}
