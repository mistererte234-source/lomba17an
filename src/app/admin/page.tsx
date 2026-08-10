import { getDashboardStats } from '@/actions/admin';
import { DashboardClient } from '@/components/dashboard-client';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Dashboard</h1>
      </div>
      <DashboardClient stats={stats} />
    </div>
  );
}
