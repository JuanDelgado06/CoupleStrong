'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useState } from 'react';
import { Button } from '../ui/button';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { Pie, PieChart, Cell } from "recharts"


const chartConfig = {
  protein: {
    label: "Protein",
    color: "hsl(var(--chart-1))",
  },
  carbs: {
    label: "Carbs",
    color: "hsl(var(--chart-2))",
  },
  fat: {
    label: "Fat",
    color: "hsl(var(--chart-4))",
  },
} satisfies ChartConfig

export function MacroCalculator() {
  const [macros, setMacros] = useState({ calories: 2200, protein: 165, carbs: 220, fat: 73 });

  const chartData = [
    { name: 'protein', value: macros.protein * 4, fill: "var(--color-protein)" },
    { name: 'carbs', value: macros.carbs * 4, fill: "var(--color-carbs)" },
    { name: 'fat', value: macros.fat * 9, fill: "var(--color-fat)" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Nutritional Guidance</CardTitle>
        <CardDescription>
          Calculate your customized macronutrient targets based on your goals.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
            <h3 className="font-headline text-lg">Your Details</h3>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input id="age" type="number" defaultValue="30" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <Input id="weight" type="number" defaultValue="70" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="height">Height (cm)</Label>
                    <Input id="height" type="number" defaultValue="175" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select defaultValue="male">
                        <SelectTrigger id="gender"><SelectValue /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                        </SelectContent>
                    </Select>
                 </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="activity">Activity Level</Label>
                <Select defaultValue="1.55">
                    <SelectTrigger id="activity"><SelectValue /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="1.2">Sedentary</SelectItem>
                        <SelectItem value="1.375">Lightly Active</SelectItem>
                        <SelectItem value="1.55">Moderately Active</SelectItem>
                        <SelectItem value="1.725">Very Active</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <Button className="w-full">Calculate</Button>
        </div>
        <div className="flex flex-col items-center justify-center">
            <ChartContainer config={chartConfig} className="mx-auto aspect-square h-[250px]">
                 <PieChart>
                    <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                    <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90}>
                         {chartData.map((entry) => (
                            <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                        ))}
                    </Pie>
                    <ChartLegend
                        content={<ChartLegendContent nameKey="name" />}
                        className="-mt-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
                    />
                 </PieChart>
            </ChartContainer>
            <div className="text-center mt-4">
                <p className="text-3xl font-bold font-headline">{macros.calories} kcal</p>
                <p className="text-muted-foreground">Total Calories</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
