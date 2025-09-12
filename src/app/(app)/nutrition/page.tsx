'use client';

import { MacroCalculator } from '@/components/nutrition/macro-calculator';
import { RecipeGenerator } from '@/components/nutrition/recipe-generator';
import { WeeklyDietGenerator } from '@/components/nutrition/weekly-diet-generator';
import { useState } from 'react';
import type { WeeklyDiet } from '@/types';
import { Button } from '@/components/ui/button';
import { generateWeeklyDiet } from '@/ai/flows/generate-weekly-diet';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

export default function NutritionPage() {
  const [macros, setMacros] = useState<{ calories: number; protein: number; carbs: number; fat: number; } | null>(null);
  const [plan, setPlan] = useState<WeeklyDiet | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGeneratePlan = async () => {
    if (!macros) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Calcula tus macros primero antes de generar un plan.',
      });
      return;
    }
    setIsLoading(true);
    setPlan(null);
    try {
      const result = await generateWeeklyDiet(macros);
      setPlan(result);
    } catch (error) {
      console.error('Failed to generate diet plan:', error);
      toast({
        variant: 'destructive',
        title: 'Falló la Generación',
        description: 'No se pudo generar el plan de dieta. Por favor, inténtalo de nuevo.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const planKey = macros ? Object.values(macros).join('-') : 'no-plan';

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Centro de Nutrición</h1>
          <p className="text-muted-foreground">
            Alimenta tus metas con elecciones nutricionales inteligentes y recetas deliciosas.
          </p>
        </div>
        <div className="flex gap-2">
            <RecipeGenerator />
        </div>
      </div>

      <MacroCalculator onMacrosCalculated={setMacros} />
      
      <div className="flex justify-center">
        <Button onClick={handleGeneratePlan} size="lg" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generando...
            </>
          ) : (
            'Generar mi plan de dieta'
          )}
        </Button>
      </div>

      <WeeklyDietGenerator key={planKey} plan={plan} />
    </div>
  );
}
