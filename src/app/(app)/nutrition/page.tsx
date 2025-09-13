'use client';

import { MacroCalculator } from '@/components/nutrition/macro-calculator';
import { WeeklyDietGenerator } from '@/components/nutrition/weekly-diet-generator';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import type { WeeklyDiet, MacroResults } from '@/types';
import { generateWeeklyDiet, WeeklyDietInput } from '@/ai/flows/generate-weekly-diet';
import { Loader2, Wand2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';


export default function NutritionPage() {
  const [macros, setMacros] = useState<MacroResults | null>(null);
  const [generatedPlan, setGeneratedPlan] = useState<WeeklyDiet | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleMacrosCalculated = (calculatedMacros: MacroResults) => {
    setMacros(calculatedMacros);
    setGeneratedPlan(null); // Clear previous plan when macros change
  };

  const handleGenerateDiet = async () => {
    if (!macros) return;
    
    setIsLoading(true);
    setGeneratedPlan(null);

    try {
      const input: WeeklyDietInput = {
        calories: macros.calories,
        protein: macros.protein,
        carbs: macros.carbs,
        fat: macros.fat,
        wheyProtein: macros.wheyProtein,
        wheyCalories: macros.wheyCalories,
      };
      const result = await generateWeeklyDiet(input);
      setGeneratedPlan(result);
    } catch (error) {
      console.error('Failed to generate diet plan:', error);
      toast({
        variant: "destructive",
        title: "Falló la Generación",
        description: "No se pudo generar el plan de dieta. Por favor, inténtalo de nuevo."
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Centro de Nutrición</h1>
          <p className="text-muted-foreground">
            Alimenta tus metas con elecciones nutricionales inteligentes.
          </p>
        </div>
      </div>

      <MacroCalculator onMacrosCalculated={handleMacrosCalculated} />

      {macros && (
        <div className="flex justify-center">
            <Button onClick={handleGenerateDiet} disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              {isLoading ? 'Generando...' : 'Generar Dieta con IA'}
            </Button>
        </div>
      )}
      
      {isLoading && (
        <Card>
            <CardHeader>
                <CardTitle>Generando tu plan de dieta...</CardTitle>
                <CardDescription>La IA está creando un plan delicioso y personalizado para ti.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center items-center p-12">
                <Loader2 className="h-12 w-12 animate-spin text-primary"/>
            </CardContent>
        </Card>
      )}

      {generatedPlan && <WeeklyDietGenerator plan={generatedPlan} />}
      
    </div>
  );
}
