'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from '@/components/ui/chart';

const chartData = [
  { month: 'January', earned: 186, redeemed: 80 },
  { month: 'February', earned: 305, redeemed: 200 },
  { month: 'March', earned: 237, redeemed: 120 },
  { month: 'April', earned: 73, redeemed: 190 },
  { month: 'May', earned: 209, redeemed: 130 },
  { month: 'June', earned: 214, redeemed: 140 },
];

const chartConfig = {
  earned: {
    label: 'Earned',
    color: 'hsl(var(--primary))',
  },
  redeemed: {
    label: 'Redeemed',
    color: 'hsl(var(--destructive))',
  },
} satisfies ChartConfig;

export default function DashboardChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart data={chartData} accessibilityLayer>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="earned" fill="var(--color-earned)" radius={4} />
        <Bar dataKey="redeemed" fill="var(--color-redeemed)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
