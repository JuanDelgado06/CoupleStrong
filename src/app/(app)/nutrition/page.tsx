'use client';

import { MacroCalculator } from '@/components/nutrition/macro-calculator';
import { WeeklyDietGenerator } from '@/components/nutrition/weekly-diet-generator';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import type { WeeklyDiet, WeeklyDietInput } from '@/types';
import { generateWeeklyDiet } from '@/ai/flows/generate-weekly-diet';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2 } from 'lucide-react';

export default function NutritionPage() {
  const [macros, setMacros] = useState<WeeklyDietInput | null>(null);
  const [generatedPlan, setGeneratedPlan] = useState<WeeklyDiet | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleMacrosCalculated = (calculatedMacros: WeeklyDietInput) => {
    setMacros(calculatedMacros);
    setGeneratedPlan(null); // Reset plan when macros change
  };

  const handleGenerateDiet = async () => {
    if (!macros) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Por favor, calcula tus macros primero.",
      });
      return;
    }
    setIsLoading(true);
    setGeneratedPlan(null);
    try {
      const result = await generateWeeklyDiet(macros);
      setGeneratedPlan(result);
    } catch (error) {
      console.error("Failed to generate diet plan:", error);
      toast({
        variant: "destructive",
        title: "Falló la Generación",
        description: "No se pudo generar el plan de dieta. Por favor, inténtalo de nuevo.",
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
              {isLoading ? 'Generando...' : 'Generar Dieta Semanal'}
            </Button>
        </div>
      )}

      {isLoading && (
         <div className="flex justify-center items-center p-12">
            <Loader2 className="h-12 w-12 animate-spin text-primary"/>
        </div>
      )}

      {generatedPlan && <WeeklyDietGenerator plan={generatedPlan} />}
      
    </div>
  );
}
