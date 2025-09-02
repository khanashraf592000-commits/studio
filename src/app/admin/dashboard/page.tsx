import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Users, Package, DollarSign, Activity } from 'lucide-react';

const stats = [
  {
    title: 'Total Customers',
    value: '1,254',
    icon: Users,
    change: '+20.1% from last month',
  },
  {
    title: 'Total Products',
    value: '342',
    icon: Package,
    change: '+180 since last week',
  },
  {
    title: 'Monthly Sales',
    value: '₹12,45,000',
    icon: DollarSign,
    change: '+12% from last month',
  },
  {
    title: 'Active Sessions',
    value: '78',
    icon: Activity,
    change: 'Currently online',
  },
];

export default function AdminDashboardPage() {
  return (
    <div>
      <h2 className="text-3xl font-bold tracking-tight mb-6">Overview</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-8">
        {/* Placeholder for future charts or more detailed reports */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Activity feed will be displayed here.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
