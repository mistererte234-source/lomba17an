import { prisma } from '@/lib/prisma';
import { SuccessClient } from '@/components/success-client';
import { notFound } from 'next/navigation';

export default async function SuccessPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const household = await prisma.household.findUnique({
    where: { id },
    include: { participants: true },
  });
  
  if (!household) notFound();
  
  return <SuccessClient household={household} />;
}
