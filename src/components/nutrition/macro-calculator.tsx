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
    label: "Proteína",
    color: "hsl(var(--chart-1))",
  },
  carbs: {
    label: "Carbs",
    color: "hsl(var(--chart-2))",
  },
  fat: {
    label: "Grasa",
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
        <CardTitle>Guía Nutricional</CardTitle>
        <CardDescription>
          Calcula tus objetivos de macronutrientes personalizados según tus metas.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
            <h3 className="font-headline text-lg">Tus Detalles</h3>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="age">Edad</Label>
                    <Input id="age" type="number" defaultValue="30" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="weight">Peso (kg)</Label>
                    <Input id="weight" type="number" defaultValue="70" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="height">Altura (cm)</Label>
                    <Input id="height" type="number" defaultValue="175" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="gender">Género</Label>
                    <Select defaultValue="male">
                        <SelectTrigger id="gender"><SelectValue /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="male">Masculino</SelectItem>
                            <SelectItem value="female">Femenino</SelectItem>
                        </SelectContent>
                    </Select>
                 </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="activity">Nivel de Actividad</Label>
                <Select defaultValue="1.55">
                    <SelectTrigger id="activity"><SelectValue /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="1.2">Sedentario</SelectItem>
                        <SelectItem value="1.375">Ligeramente Activo</SelectItem>
                        <SelectItem value="1.55">Moderadamente Activo</SelectItem>
                        <SelectItem value="1.725">Muy Activo</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <Button className="w-full">Calcular</Button>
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
                <p className="text-muted-foreground">Calorías Totales</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
