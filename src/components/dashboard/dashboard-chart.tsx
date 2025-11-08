'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import {
  ChartContainer,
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
    color: 'hsl(var(--chart-4))',
  },
  redeemed: {
    label: 'Redeemed',
    color: 'hsl(var(--chart-2))',
  },
} satisfies ChartConfig;

export default function DashboardChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <AreaChart
        data={chartData}
        margin={{
          left: 12,
          right: 12,
        }}
        accessibilityLayer
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis tickLine={false} axisLine={false} tickMargin={8} />
        <Tooltip content={<ChartTooltipContent />} />
        <defs>
          <linearGradient id="fillEarned" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="5%"
              stopColor="var(--color-earned)"
              stopOpacity={0.8}
            />
            <stop
              offset="95%"
              stopColor="var(--color-earned)"
              stopOpacity={0.1}
            />
          </linearGradient>
          <linearGradient id="fillRedeemed" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="5%"
              stopColor="var(--color-redeemed)"
              stopOpacity={0.8}
            />
            <stop
              offset="95%"
              stopColor="var(--color-redeemed)"
              stopOpacity={0.1}
            />
          </linearGradient>
        </defs>
        <Area
          dataKey="earned"
          type="natural"
          fill="url(#fillEarned)"
          fillOpacity={0.4}
          stroke="var(--color-earned)"
          stackId="a"
        />
        <Area
          dataKey="redeemed"
          type="natural"
          fill="url(#fillRedeemed)"
          fillOpacity={0.4}
          stroke="var(--color-redeemed)"
          stackId="a"
        />
      </AreaChart>
    </ChartContainer>
  );
}
