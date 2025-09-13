'use client';

import { MacroCalculator } from '@/components/nutrition/macro-calculator';
import { WeeklyDietGenerator } from '@/components/nutrition/weekly-diet-generator';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import type { MacroResults, WeeklyDiet } from '@/types';
import { sampleWeeklyDiets } from '@/lib/data';
import { generateWeeklyDiet, WeeklyDietInput } from '@/ai/flows/generate-weekly-diet';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function NutritionPage() {
  const [macros, setMacros] = useState<MacroResults | null>(null);
  const [showDiet, setShowDiet] = useState(false);
  const [currentDiet, setCurrentDiet] = useState<WeeklyDiet | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleMacrosCalculated = (calculatedMacros: MacroResults) => {
    setMacros(calculatedMacros);
    setShowDiet(false);
    setCurrentDiet(null);
  };
  
  const handleGenerateDiet = async () => {
    if (!macros) return;
    setIsLoading(true);
    setShowDiet(false);
    setCurrentDiet(null);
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
      // El resultado de la IA no tiene un ID, se lo añadimos para que sea compatible
      const dietWithId: WeeklyDiet = { ...result, id: `ai-${Date.now()}` };
      setCurrentDiet(dietWithId);
      setShowDiet(true);
    } catch(e) {
      console.error(e);
      toast({
        variant: "destructive",
        title: "Error al generar la dieta",
        description: "Hubo un problema con el servicio de IA. Por favor, intenta de nuevo.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleShowSampleDiet = () => {
    if (!macros) return;
    
    if (showDiet) {
        setShowDiet(false);
        setCurrentDiet(null);
        return;
    }

    const goal = macros.goal as keyof typeof sampleWeeklyDiets;
    const usesWhey = !!(macros.wheyProtein && macros.wheyProtein > 0);
    const dietOptions = sampleWeeklyDiets[goal]?.[usesWhey ? 'withWhey' : 'withoutWhey'] || [];
    
    if (dietOptions.length > 0) {
      // Si no hay dieta actual, o la actual es de IA, seleccionamos una nueva de las de ejemplo
      if (!currentDiet || currentDiet.id.startsWith('ai-')) {
        const newDiet = dietOptions[Math.floor(Math.random() * dietOptions.length)];
        setCurrentDiet(newDiet);
      }
      setShowDiet(true);
    } else {
       toast({
        variant: "destructive",
        title: "Sin dietas de ejemplo",
        description: "No se encontraron dietas de ejemplo para esta configuración.",
      });
    }
  }

  const handleNewDietRequest = () => {
    if (!macros || !currentDiet) return;

    const goal = macros.goal as keyof typeof sampleWeeklyDiets;
    const usesWhey = !!(macros.wheyProtein && macros.wheyProtein > 0);
    const dietOptions = sampleWeeklyDiets[goal]?.[usesWhey ? 'withWhey' : 'withoutWhey'] || [];
    
    if (dietOptions.length > 1) {
      const otherDiets = dietOptions.filter(d => d.id !== currentDiet.id);
      const newDiet = otherDiets[Math.floor(Math.random() * otherDiets.length)];
      setCurrentDiet(newDiet);
    }
  };

  const getDietOptionsCount = () => {
    if (!macros) return 0;
    const goal = macros.goal as keyof typeof sampleWeeklyDiets;
    const usesWhey = !!(macros.wheyProtein && macros.wheyProtein > 0);
    return (sampleWeeklyDiets[goal]?.[usesWhey ? 'withWhey' : 'withoutWhey'] || []).length;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Centro de Nutrición</h1>
          <p className="text-muted-foreground">
            Calcula tus macros y genera un plan de dieta personalizado con IA.
          </p>
        </div>
      </div>

      <MacroCalculator onMacrosCalculated={handleMacrosCalculated} />

      {macros && (
        <div className="flex justify-center gap-4 flex-wrap">
            <Button onClick={handleGenerateDiet} disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generando Dieta con IA
                </>
              ) : (
                "Generar Dieta con IA"
              )}
            </Button>
            <Button onClick={handleShowSampleDiet} variant="secondary" disabled={isLoading}>
                {showDiet && !currentDiet?.id.startsWith('ai-') ? "Ocultar Dieta de Ejemplo" : "Mostrar Dieta de Ejemplo"}
            </Button>
            {showDiet && !currentDiet?.id.startsWith('ai-') && getDietOptionsCount() > 1 && (
              <Button variant="outline" onClick={handleNewDietRequest} disabled={isLoading}>
                Ver Otra Dieta de Ejemplo
              </Button>
            )}
        </div>
      )}
      
      {isLoading && (
         <Card>
            <CardHeader>
                <CardTitle>Generando tu plan de dieta...</CardTitle>
                <CardDescription>La IA está personalizando las comidas según tus macros.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center items-center p-12">
                <Loader2 className="h-12 w-12 animate-spin text-primary"/>
            </CardContent>
        </Card>
      )}

      {showDiet && currentDiet && !isLoading && (
        <WeeklyDietGenerator 
          plan={currentDiet} 
          isGeneratedByAI={currentDiet.id.startsWith('ai-')}
          wheyInfo={macros && macros.wheyProtein ? { protein: macros.wheyProtein, calories: macros.wheyCalories || 0 } : undefined}
        />
      )}
      
    </div>
  );
}
