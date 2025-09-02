'use client';

import { useState, useEffect } from 'react';
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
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
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Calendar as CalendarIcon } from 'lucide-react';
import { DateRange } from 'react-day-picker';
import { addDays, format, subDays, subMonths } from 'date-fns';
import { cn } from '@/lib/utils';

// Helper function to generate mock sales data for a date range
const generateSalesData = (dateRange: DateRange) => {
  if (!dateRange.from || !dateRange.to) return [];
  const data = [];
  let currentDate = new Date(dateRange.from);
  while (currentDate <= dateRange.to) {
    data.push({
      date: format(currentDate, 'yyyy-MM-dd'),
      sales: Math.floor(Math.random() * 2000) + 500,
    });
    currentDate = addDays(currentDate, 1);
  }
  return data;
};

// Helper function to generate mock customer data for a date range
const generateCustomerData = (dateRange: DateRange) => {
    if (!dateRange.from || !dateRange.to) return [];
    const data = [];
    let currentDate = new Date(dateRange.from);
    let active = 150;
    while (currentDate <= dateRange.to) {
        const newCustomers = Math.floor(Math.random() * 10) + 1;
        active += newCustomers;
        data.push({
            date: format(currentDate, 'yyyy-MM-dd'),
            new: newCustomers,
            active: active,
        });
        currentDate = addDays(currentDate, 1);
    }
    return data;
};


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
    label: 'Total Customers',
    color: 'hsl(var(--chart-3))',
  },
};

export default function ReportsPage() {
  const [date, setDate] = useState<DateRange | undefined>({
    from: subDays(new Date(), 29),
    to: new Date(),
  });

  const [salesData, setSalesData] = useState<any[]>([]);
  const [customerData, setCustomerData] = useState<any[]>([]);

  useEffect(() => {
    if (date) {
      setSalesData(generateSalesData(date));
      setCustomerData(generateCustomerData(date));
    }
  }, [date]);

  const setDatePreset = (days: number) => {
    setDate({ from: subDays(new Date(), days - 1), to: new Date() });
  };
  
  const setMonthPreset = (months: number) => {
    setDate({ from: subMonths(new Date(), months), to: new Date() });
  };

  const tickFormatter = (value: string) => {
    return format(new Date(value), 'dd MMM');
  }

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <CardTitle className="uppercase">Analytics</CardTitle>
            <CardDescription className="uppercase">
              View key metrics over your selected date range.
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center justify-start md:justify-end gap-2">
            <Button variant="outline" onClick={() => setDatePreset(1)} className="uppercase">Today</Button>
            <Button variant="outline" onClick={() => setDatePreset(7)} className="uppercase">Last 7 Days</Button>
            <Button variant="outline" onClick={() => setDatePreset(30)} className="uppercase">Last 30 Days</Button>
            <Button variant="outline" onClick={() => setMonthPreset(3)} className="uppercase">Last 3 Months</Button>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  id="date"
                  variant={"outline"}
                  className={cn(
                    "w-full sm:w-[260px] justify-start text-left font-normal uppercase",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date?.from ? (
                    date.to ? (
                      <>
                        {format(date.from, "LLL dd, y")} -{" "}
                        {format(date.to, "LLL dd, y")}
                      </>
                    ) : (
                      format(date.from, "LLL dd, y")
                    )
                  ) : (
                    <span>Pick a date</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  initialFocus
                  mode="range"
                  defaultMonth={date?.from}
                  selected={date}
                  onSelect={setDate}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="uppercase">Sales Over Time</CardTitle>
            <CardDescription className="uppercase">
              A bar chart showing total sales for the selected period.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={salesChartConfig} className="min-h-[300px]">
              <BarChart data={salesData}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="date" tickLine={false} tickMargin={10} axisLine={false} tickFormatter={tickFormatter}/>
                <YAxis />
                <Tooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="sales" fill="var(--color-sales)" radius={8} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="uppercase">Customer Growth</CardTitle>
            <CardDescription className="uppercase">
              A line chart showing new vs. total active customers.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={customerChartConfig}
              className="min-h-[300px]"
            >
              <LineChart data={customerData}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={tickFormatter} />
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
    </div>
  );
}
