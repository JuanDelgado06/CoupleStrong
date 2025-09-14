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
    color: 'hsl(var(--primary))',
  },
  bodyFat: {
    label: 'Grasa Corporal (%)',
    color: 'hsl(var(--accent))',
  },
} satisfies ChartConfig;

export function ProgressChart({ user, data }: ProgressChartProps) {
  return (
    <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
      <AreaChart
        accessibilityLayer
        data={data}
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
          domain={['auto', 'auto']}
          name="Peso"
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          dataKey="bodyFat"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickCount={5}
          domain={['auto', 'auto']}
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
        />
        <Area
          dataKey="bodyFat"
          type="natural"
          fill="var(--color-bodyFat)"
          fillOpacity={0.4}
          stroke="var(--color-bodyFat)"
          stackId="b"
          yAxisId="right"
        />
      </AreaChart>
    </ChartContainer>
  );
}
