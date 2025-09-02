'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';

const salesData = [
  { month: 'January', sales: Math.floor(Math.random() * 5000) + 1000 },
  { month: 'February', sales: Math.floor(Math.random() * 5000) + 1000 },
  { month: 'March', sales: Math.floor(Math.random() * 5000) + 1000 },
  { month: 'April', sales: Math.floor(Math.random() * 5000) + 1000 },
  { month: 'May', sales: Math.floor(Math.random() * 5000) + 1000 },
  { month: 'June', sales: Math.floor(Math.random() * 5000) + 1000 },
];

const customerData = [
  { date: '2024-05-01', new: 5, active: 150 },
  { date: '2024-05-02', new: 7, active: 152 },
  { date: '2024-05-03', new: 3, active: 155 },
  { date: '2024-05-04', new: 10, active: 160 },
  { date: '2024-05-05', new: 6, active: 166 },
  { date: '2024-05-06', new: 8, active: 170 },
];

const salesChartConfig: ChartConfig = {
  sales: {
    label: 'Sales',
    color: 'hsl(var(--chart-1))',
  },
};

const customerChartConfig: ChartConfig = {
  new: {
    label: 'New Customers',
    color: 'hsl(var(--chart-2))',
  },
  active: {
    label: 'Active Customers',
    color: 'hsl(var(--chart-3))',
  },
};

export default function ReportsPage() {
  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Monthly Sales</CardTitle>
          <CardDescription>
            A bar chart showing total sales per month for the last 6 months.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={salesChartConfig} className="min-h-[300px]">
            <BarChart data={salesData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <YAxis />
              <Tooltip cursor={false} content={<ChartTooltipContent />} />
              <Bar dataKey="sales" fill="var(--color-sales)" radius={8} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Customer Growth</CardTitle>
          <CardDescription>
            A line chart showing new vs. total active customers over time.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={customerChartConfig}
            className="min-h-[300px]"
          >
            <LineChart data={customerData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', {day: 'numeric', month: 'short'})}
              />
              <YAxis />
              <Tooltip cursor={false} content={<ChartTooltipContent />} />
              <Legend />
              <Line
                type="monotone"
                dataKey="new"
                stroke="var(--color-new)"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="active"
                stroke="var(--color-active)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
