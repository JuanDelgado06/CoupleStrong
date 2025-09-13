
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
import { useState, useEffect, useCallback } from 'react';
import { Button } from '../ui/button';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
} from "@/components/ui/chart"
import { Pie, PieChart, Cell } from "recharts"
import { MacroResults, UserProfile } from '@/types';
import { Switch } from '../ui/switch';
import { useUser } from '@/context/user-context';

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

type MacroCalculatorProps = {
  user: UserProfile;
  onMacrosCalculated: (macros: MacroResults) => void;
}

export function MacroCalculator({ user, onMacrosCalculated }: MacroCalculatorProps) {
  const { updateUser } = useUser();
  
  const [weight, setWeight] = useState(user.weight || '');
  const [height, setHeight] = useState(user.height || '');
  const [gender, setGender] = useState(user.gender || 'male');
  const [activityLevel, setActivityLevel] = useState(user.activityLevel || 1.55);
  const [goal, setGoal] = useState(user.fitnessGoal || 'maintenance');
  const [targetWeight, setTargetWeight] = useState(user.targetWeight || '');
  const [usesWhey, setUsesWhey] = useState(user.usesWhey || false);
  const [wheyProtein, setWheyProtein] = useState(user.wheyProtein || '');
  const [wheyCalories, setWheyCalories] = useState(user.wheyCalories || '');

  const [macros, setMacros] = useState(user.macros || { calories: 0, protein: 0, carbs: 0, fat: 0 });

  useEffect(() => {
    setWeight(user.weight || '');
    setHeight(user.height || '');
    setGender(user.gender || 'male');
    setActivityLevel(user.activityLevel || 1.55);
    setGoal(user.fitnessGoal || 'maintenance');
    setTargetWeight(user.targetWeight || '');
    setUsesWhey(user.usesWhey || false);
    setWheyProtein(user.wheyProtein || '');
    setWheyCalories(user.wheyCalories || '');
    setMacros(user.macros || { calories: 0, protein: 0, carbs: 0, fat: 0 });
  }, [user]);
  
  const calculateMacros = useCallback(() => {
    const numWeight = parseFloat(weight) || 0;
    const numHeight = parseFloat(height) || 0;
    const numAge = 30; // Default age
    const numTargetWeight = targetWeight ? parseFloat(targetWeight) : undefined;
    
    if (numWeight === 0 || numHeight === 0) {
      setMacros({ calories: 0, protein: 0, carbs: 0, fat: 0 });
      return;
    };

    let bmr;
    if (gender === 'male') {
      bmr = 88.362 + (13.397 * numWeight) + (4.799 * numHeight) - (5.677 * numAge);
    } else {
      bmr = 447.593 + (9.247 * numWeight) + (3.098 * numHeight) - (4.330 * numAge);
    }

    let tdee = bmr * activityLevel;

    switch (goal) {
      case 'fat loss':
        if (numTargetWeight && numTargetWeight < numWeight) {
          const deficit = Math.min(300 + (numWeight - numTargetWeight) * 10, 500);
          tdee -= deficit;
        } else {
          tdee -= 500;
        }
        break;
      case 'muscle gain':
        if (numTargetWeight && numTargetWeight > numWeight) {
          const surplus = Math.min(300 + (numTargetWeight - numWeight) * 10, 500);
          tdee += surplus;
        } else {
          tdee += 300;
        }
        break;
      default: // maintenance
        break;
    }
    
    let proteinMultiplier = 1.8;
    if (goal === 'muscle gain' || goal === 'fat loss') {
      proteinMultiplier = 2.2;
    }

    const totalProtein = Math.round(numWeight * proteinMultiplier);
    const totalFat = Math.round((tdee * 0.25) / 9);
    const proteinCalories = totalProtein * 4;
    const fatCalories = totalFat * 9;
    const totalCarbs = Math.round((tdee - proteinCalories - fatCalories) / 4);
    const totalCalories = Math.round(tdee);

    const numWheyProtein = usesWhey ? (parseFloat(wheyProtein) || 0) : 0;
    const numWheyCalories = usesWhey ? (parseFloat(wheyCalories) || 0) : 0;
    
    const foodCalories = totalCalories - numWheyCalories;
    const foodProtein = totalProtein - numWheyProtein;
    const foodFat = totalFat; // Assuming whey protein doesn't significantly alter fat intake
    const foodCarbs = Math.round((foodCalories - (foodProtein * 4) - (foodFat * 9)) / 4);


    const newMacros = {
      calories: foodCalories,
      protein: foodProtein,
      carbs: foodCarbs > 0 ? foodCarbs : 0,
      fat: foodFat,
    };
    setMacros(newMacros);

  }, [weight, height, gender, activityLevel, goal, targetWeight, usesWhey, wheyProtein, wheyCalories]);


  const handleCalculateAndSave = () => {
    const fullMacroResults: MacroResults = {
      ...macros,
      goal,
      wheyProtein: usesWhey ? parseFloat(wheyProtein) || 0 : undefined,
      wheyCalories: usesWhey ? parseFloat(wheyCalories) || 0 : undefined,
    };
    
    const userDataToUpdate: Partial<UserProfile> = {
      macros,
      fitnessGoal: goal as UserProfile['fitnessGoal'],
      weight,
      height,
      gender: gender as UserProfile['gender'],
      activityLevel,
      targetWeight,
      usesWhey,
      wheyProtein,
      wheyCalories,
    };
    
    updateUser(user.id, userDataToUpdate);
    onMacrosCalculated(fullMacroResults);
  }
  
  useEffect(() => {
    calculateMacros();
  // We only want this to run when these specific values change.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [weight, height, gender, activityLevel, goal, targetWeight, usesWhey, wheyProtein, wheyCalories]);

  const chartData = [
    { name: 'protein', value: macros.protein * 4, grams: macros.protein, unit: 'g', fill: "var(--color-protein)" },
    { name: 'carbs', value: macros.carbs * 4, grams: macros.carbs, unit: 'g', fill: "var(--color-carbs)" },
    { name: 'fat', value: macros.fat * 9, grams: macros.fat, unit: 'g', fill: "var(--color-fat)" },
  ];

  const handleInputChange = <K extends keyof UserProfile>(field: K, value: UserProfile[K]) => {
     switch (field) {
      case 'weight': setWeight(value as string); break;
      case 'height': setHeight(value as string); break;
      case 'gender': setGender(value as 'male' | 'female'); break;
      case 'activityLevel': setActivityLevel(value as number); break;
      case 'fitnessGoal': setGoal(value as string); break;
      case 'targetWeight': setTargetWeight(value as string); break;
      case 'usesWhey': setUsesWhey(value as boolean); break;
      case 'wheyProtein': setWheyProtein(value as string); break;
      case 'wheyCalories': setWheyCalories(value as string); break;
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Guía Nutricional</CardTitle>
        <CardDescription>
          Calcula tus objetivos de macronutrientes personalizados. Esta herramienta utiliza la ecuación de Harris-Benedict para estimar tus necesidades calóricas.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
            <h3 className="font-headline text-lg">Tus Detalles</h3>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="weight">Peso (kg)</Label>
                    <Input id="weight" type="number" value={weight} onChange={(e) => handleInputChange('weight', e.target.value)} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="height">Altura (cm)</Label>
                    <Input id="height" type="number" value={height} onChange={(e) => handleInputChange('height', e.target.value)} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="gender">Género</Label>
                    <Select value={gender} onValueChange={(v) => handleInputChange('gender', v as UserProfile['gender'])}>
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
                <Select value={String(activityLevel)} onValueChange={(val) => handleInputChange('activityLevel', parseFloat(val))}>
                    <SelectTrigger id="activity"><SelectValue /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="1.2">Sedentario</SelectItem>
                        <SelectItem value="1.375">Ligeramente Activo</SelectItem>
                        <SelectItem value="1.55">Moderadamente Activo</SelectItem>
                        <SelectItem value="1.725">Muy Activo</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="goal">Meta</Label>
                <Select value={goal} onValueChange={(v) => handleInputChange('fitnessGoal', v as UserProfile['fitnessGoal'])}>
                    <SelectTrigger id="goal"><SelectValue /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="fat loss">Perder Grasa</SelectItem>
                        <SelectItem value="maintenance">Mantenimiento</SelectItem>
                        <SelectItem value="muscle gain">Ganar Músculo</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             {(goal === 'muscle gain' || goal === 'fat loss') && (
                <div className="space-y-2">
                  <Label htmlFor="targetWeight">Peso Objetivo (kg)</Label>
                  <Input 
                    id="targetWeight" 
                    type="number" 
                    placeholder="ej: 80"
                    value={targetWeight} 
                    onChange={(e) => handleInputChange('targetWeight', e.target.value)} 
                  />
                </div>
              )}
            <div className="space-y-4 rounded-lg border p-4">
                <div className="flex items-center justify-between">
                    <Label htmlFor="uses-whey" className="font-medium">¿Usas Proteína de Suero?</Label>
                    <Switch id="uses-whey" checked={usesWhey} onCheckedChange={(c) => handleInputChange('usesWhey', c)} />
                </div>
                {usesWhey && (
                    <div className="grid grid-cols-2 gap-4 pt-2">
                        <div className="space-y-2">
                            <Label htmlFor="whey-protein">Proteína (g)</Label>
                            <Input id="whey-protein" type="number" placeholder="ej: 25" value={wheyProtein} onChange={(e) => handleInputChange('wheyProtein', e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="whey-calories">Calorías</Label>
                            <Input id="whey-calories" type="number" placeholder="ej: 120" value={wheyCalories} onChange={(e) => handleInputChange('wheyCalories', e.target.value)} />
                        </div>
                    </div>
                )}
            </div>

            <Button className="w-full" onClick={handleCalculateAndSave}>Calcular y Guardar en Perfil</Button>
        </div>
        <div className="flex flex-col items-center justify-center rounded-xl bg-muted/30 p-4">
            <ChartContainer config={chartConfig} className="mx-auto aspect-square h-[250px]">
                 <PieChart>
                    <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                    <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90} strokeWidth={2}>
                         {chartData.map((entry) => (
                            <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                        ))}
                    </Pie>
                    <ChartLegend
                      content={({ payload }) => {
                        return (
                          <div className="flex flex-wrap gap-x-4 gap-y-1 justify-center">
                            {payload?.map((entry) => {
                              const config = chartConfig[entry.value as keyof typeof chartConfig];
                              const data = chartData.find(d => d.name === entry.value);
                              return (
                                <div key={entry.value} className="flex items-center gap-1.5 text-sm">
                                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: config.color }}></div>
                                  <span>{config.label}</span>
                                  <span className="font-medium text-muted-foreground">{data?.grams}{data?.unit}</span>
                                </div>
                              );
                            })}
                          </div>
                        );
                      }}
                      className="-mt-2"
                    />
                 </PieChart>
            </ChartContainer>
            <div className="text-center mt-4">
                <p className="text-3xl font-bold font-headline">{macros.calories} kcal</p>
                <p className="text-muted-foreground">Calorías (de comida)</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
