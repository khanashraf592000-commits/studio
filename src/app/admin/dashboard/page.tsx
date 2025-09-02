
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Users, Package, DollarSign, Activity, Shield } from 'lucide-react';
import { mockCustomers, mockProducts, mockStaff } from '@/lib/mock-data';

export default function AdminDashboardPage() {
  const stats = [
    {
      title: 'Total Customers',
      value: mockCustomers.length.toLocaleString(),
      icon: Users,
      change: '+20.1% from last month',
      color: 'bg-blue-500/10 text-blue-500 dark:bg-blue-500/20 dark:text-blue-400',
      iconColor: 'text-blue-500 dark:text-blue-400'
    },
    {
      title: 'Total Products',
      value: mockProducts.length.toLocaleString(),
      icon: Package,
      change: '+180 since last week',
      color: 'bg-amber-500/10 text-amber-500 dark:bg-amber-500/20 dark:text-amber-400',
      iconColor: 'text-amber-500 dark:text-amber-400'
    },
     {
      title: 'Total Staff',
      value: mockStaff.length.toLocaleString(),
      icon: Shield,
      change: `Total staff members`,
      color: 'bg-green-500/10 text-green-500 dark:bg-green-500/20 dark:text-green-400',
      iconColor: 'text-green-500 dark:text-green-400'
    },
    {
      title: 'Active Sessions',
      value: '78',
      icon: Activity,
      change: 'Currently online',
      color: 'bg-indigo-500/10 text-indigo-500 dark:bg-indigo-500/20 dark:text-indigo-400',
      iconColor: 'text-indigo-500 dark:text-indigo-400'
    },
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold tracking-tight mb-6 uppercase">Overview</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className={stat.color}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium uppercase">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.iconColor}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground uppercase">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-8">
        {/* Placeholder for future charts or more detailed reports */}
        <Card>
          <CardHeader>
            <CardTitle className="uppercase">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground uppercase">Activity feed will be displayed here.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
