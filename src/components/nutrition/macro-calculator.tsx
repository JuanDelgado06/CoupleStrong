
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
import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
} from "@/components/ui/chart"
import { Pie, PieChart, Cell } from "recharts"
import { MacroResults, UserProfile, ProgressMetric } from '@/types';
import { Switch } from '../ui/switch';
import { useUser } from '@/context/user-context';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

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

type FormState = {
  weight: string;
  height: string;
  gender: 'male' | 'female';
  activityLevel: number;
  goal: string;
  targetWeight: string;
  usesWhey: boolean;
  wheyProtein: string;
  wheyCalories: string;
};

// Calculates TOTAL macros, without subtracting whey.
const calculateMacros = (currentState: FormState) => {
    const { weight, height, gender, activityLevel, goal, targetWeight } = currentState;
    const numWeight = parseFloat(weight) || 0;
    const numHeight = parseFloat(height) || 0;
    const numAge = 30; // Default age
    const numTargetWeight = targetWeight ? parseFloat(targetWeight) : undefined;
    
    if (numWeight === 0 || numHeight === 0) {
      return { calories: 0, protein: 0, carbs: 0, fat: 0 };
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

    const totalCalories = Math.round(tdee);
    const totalProtein = Math.round(numWeight * proteinMultiplier);
    const totalFat = Math.round((totalCalories * 0.25) / 9);
    const proteinCalories = totalProtein * 4;
    const fatCalories = totalFat * 9;
    const totalCarbs = Math.round((totalCalories - proteinCalories - fatCalories) / 4);

    return {
      calories: totalCalories > 0 ? totalCalories : 0,
      protein: totalProtein > 0 ? totalProtein : 0,
      carbs: totalCarbs > 0 ? totalCarbs : 0,
      fat: totalFat > 0 ? totalFat : 0,
    };
  };


export function MacroCalculator({ user, onMacrosCalculated }: MacroCalculatorProps) {
  const { updateUser } = useUser();
  
  const [formState, setFormState] = useState<FormState>({
    weight: user.weight || '0',
    height: user.height || '0',
    gender: user.gender || 'male',
    activityLevel: user.activityLevel || 1.55,
    goal: user.fitnessGoal || 'maintenance',
    targetWeight: user.targetWeight || '',
    usesWhey: user.usesWhey || false,
    wheyProtein: user.wheyProtein || '0',
    wheyCalories: user.wheyCalories || '0',
  });

  const [displayMacros, setDisplayMacros] = useState({ calories: 0, protein: 0, carbs: 0, fat: 0 });

  useEffect(() => {
    setFormState({
      weight: user.weight || '0',
      height: user.height || '0',
      gender: user.gender || 'male',
      activityLevel: user.activityLevel || 1.55,
      goal: user.fitnessGoal || 'maintenance',
      targetWeight: user.targetWeight || '',
      usesWhey: user.usesWhey || false,
      wheyProtein: user.wheyProtein || '0',
      wheyCalories: user.wheyCalories || '0',
    });

    // Calculate and set macros for display (food only)
    const totalMacros = user.macros || { calories: 0, protein: 0, carbs: 0, fat: 0 };
    const numWheyProtein = user.usesWhey ? (parseFloat(user.wheyProtein || '0') || 0) : 0;
    const numWheyCalories = user.usesWhey ? (parseFloat(user.wheyCalories || '0') || 0) : 0;
    
    const foodCalories = totalMacros.calories - numWheyCalories;
    const foodProtein = totalMacros.protein - numWheyProtein;
    const foodFat = totalMacros.fat;
    const foodCarbs = Math.round((foodCalories - (foodProtein * 4) - (foodFat * 9)) / 4);

    setDisplayMacros({
        calories: foodCalories > 0 ? foodCalories : 0,
        protein: foodProtein > 0 ? foodProtein : 0,
        carbs: foodCarbs > 0 ? foodCarbs : 0,
        fat: foodFat > 0 ? foodFat : 0,
    });

  }, [user]);


  const handleInputChange = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setFormState(prevState => ({
      ...prevState,
      [field]: value,
    }));
  };
  
  const handleCalculateAndSave = () => {
    // 1. Calculate TOTAL target macros based on the current form state
    const totalMacros = calculateMacros(formState);
    if (!totalMacros) return;
    
    // 2. Add a new point to the progress chart data
    const currentProgress = user.progress || [];
    const lastProgressEntry = currentProgress[currentProgress.length - 1];
    
    const newProgressEntry: ProgressMetric = {
      date: format(new Date(), 'MMM', { locale: es }),
      weight: parseFloat(formState.weight) || 0,
      bodyFat: lastProgressEntry ? lastProgressEntry.bodyFat : (user.gender === 'male' ? 15 : 25) // Use last value or a default
    };

    const newProgress = [...currentProgress, newProgressEntry];
    
    // 3. Prepare data for saving (this includes the TOTAL macros and the new progress)
    const userDataToUpdate: Partial<UserProfile> = {
      macros: totalMacros,
      progress: newProgress,
      fitnessGoal: formState.goal as UserProfile['fitnessGoal'],
      weight: formState.weight,
      height: formState.height,
      gender: formState.gender as UserProfile['gender'],
      activityLevel: formState.activityLevel,
      targetWeight: formState.targetWeight,
      usesWhey: formState.usesWhey,
      wheyProtein: formState.wheyProtein,
      wheyCalories: formState.wheyCalories,
    };
    
    // 4. Update the user profile locally and in localStorage
    updateUser(user.id, userDataToUpdate);
    
    // 5. Prepare data for the diet generator (macros for FOOD ONLY)
    const numWheyProtein = formState.usesWhey ? (parseFloat(formState.wheyProtein) || 0) : 0;
    const numWheyCalories = formState.usesWhey ? (parseFloat(formState.wheyCalories) || 0) : 0;
    
    const foodCalories = totalMacros.calories - numWheyCalories;
    const foodProtein = totalMacros.protein - numWheyProtein;
    const foodFat = totalMacros.fat;
    const foodCarbs = Math.round((foodCalories - (foodProtein * 4) - (foodFat * 9)) / 4);

    const dietGeneratorInput: MacroResults = {
      calories: foodCalories > 0 ? foodCalories : 0,
      protein: foodProtein > 0 ? foodProtein : 0,
      carbs: foodCarbs > 0 ? foodCarbs : 0,
      fat: foodFat > 0 ? foodFat : 0,
      goal: formState.goal,
      wheyProtein: numWheyProtein,
      wheyCalories: numWheyCalories,
    };

    // 6. Update the local display macros for the chart to show FOOD macros
    setDisplayMacros({
        calories: dietGeneratorInput.calories,
        protein: dietGeneratorInput.protein,
        carbs: dietGeneratorInput.carbs,
        fat: dietGeneratorInput.fat,
    });

    // 7. Notify the parent component to generate a diet plan
    onMacrosCalculated(dietGeneratorInput);
  }

  const chartData = [
    { name: 'protein', value: displayMacros.protein * 4, grams: displayMacros.protein, unit: 'g', fill: "var(--color-protein)" },
    { name: 'carbs', value: displayMacros.carbs * 4, grams: displayMacros.carbs, unit: 'g', fill: "var(--color-carbs)" },
    { name: 'fat', value: displayMacros.fat * 9, grams: displayMacros.fat, unit: 'g', fill: "var(--color-fat)" },
  ];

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
                    <Input id="weight" type="number" value={formState.weight} onChange={(e) => handleInputChange('weight', e.target.value)} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="height">Altura (cm)</Label>
                    <Input id="height" type="number" value={formState.height} onChange={(e) => handleInputChange('height', e.target.value)} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="gender">Género</Label>
                    <Select value={formState.gender} onValueChange={(v) => handleInputChange('gender', v as UserProfile['gender'])}>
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
                <Select value={String(formState.activityLevel)} onValueChange={(val) => handleInputChange('activityLevel', parseFloat(val))}>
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
                <Select value={formState.goal} onValueChange={(v) => handleInputChange('goal', v as UserProfile['fitnessGoal'])}>
                    <SelectTrigger id="goal"><SelectValue /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="fat loss">Perder Grasa</SelectItem>
                        <SelectItem value="maintenance">Mantenimiento</SelectItem>
                        <SelectItem value="muscle gain">Ganar Músculo</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             {(formState.goal === 'muscle gain' || formState.goal === 'fat loss') && (
                <div className="space-y-2">
                  <Label htmlFor="targetWeight">Peso Objetivo (kg)</Label>
                  <Input 
                    id="targetWeight" 
                    type="number" 
                    placeholder="ej: 80"
                    value={formState.targetWeight} 
                    onChange={(e) => handleInputChange('targetWeight', e.target.value)} 
                  />
                </div>
              )}
            <div className="space-y-4 rounded-lg border p-4">
                <div className="flex items-center justify-between">
                    <Label htmlFor="uses-whey" className="font-medium">¿Usas Proteína de Suero?</Label>
                    <Switch id="uses-whey" checked={formState.usesWhey} onCheckedChange={(c) => handleInputChange('usesWhey', c)} />
                </div>
                {formState.usesWhey && (
                    <div className="grid grid-cols-2 gap-4 pt-2">
                        <div className="space-y-2">
                            <Label htmlFor="whey-protein">Proteína (g)</Label>
                            <Input id="whey-protein" type="number" placeholder="ej: 25" value={formState.wheyProtein} onChange={(e) => handleInputChange('wheyProtein', e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="whey-calories">Calorías</Label>
                            <Input id="whey-calories" type="number" placeholder="ej: 120" value={formState.wheyCalories} onChange={(e) => handleInputChange('wheyCalories', e.target.value)} />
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
                <p className="text-3xl font-bold font-headline">{displayMacros.calories} kcal</p>
                <p className="text-muted-foreground">Calorías (de comida)</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}

    