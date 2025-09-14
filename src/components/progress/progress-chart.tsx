
'use client';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { ProgressMetric, UserProfile } from '@/types';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';

type ProgressChartProps = {
  user: UserProfile;
  data: ProgressMetric[];
};

const chartConfig = {
  weight: {
    label: 'Peso (kg)',
    color: 'hsl(var(--chart-1))',
  },
  bodyFat: {
    label: 'Grasa Corporal (%)',
    color: 'hsl(var(--chart-2))',
  },
} satisfies ChartConfig;

export function ProgressChart({ user, data }: ProgressChartProps) {
  const chartData = data || [];

  return (
    <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
      <AreaChart
        accessibilityLayer
        data={chartData}
        margin={{
          left: 12,
          right: 12,
          top: 10,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis
          yAxisId="left"
          dataKey="weight"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickCount={5}
          name="Peso"
        />
        <YAxis
          yAxisId="right"
          dataKey="bodyFat"
          orientation="right"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickCount={5}
          name="Grasa Corporal"
        />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Area
          dataKey="weight"
          type="natural"
          fill="var(--color-weight)"
          fillOpacity={0.4}
          stroke="var(--color-weight)"
          stackId="a"
          yAxisId="left"
          name="Peso (kg)"
        />
        <Area
          dataKey="bodyFat"
          type="natural"
          fill="var(--color-bodyFat)"
          fillOpacity={0.4}
          stroke="var(--color-bodyFat)"
          stackId="b"
          yAxisId="right"
          name="Grasa Corporal (%)"
        />
      </AreaChart>
    </ChartContainer>
  );
}
