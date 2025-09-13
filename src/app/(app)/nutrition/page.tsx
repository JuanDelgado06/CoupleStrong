'use client';

import { MacroCalculator } from '@/components/nutrition/macro-calculator';
import { WeeklyDietGenerator } from '@/components/nutrition/weekly-diet-generator';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import type { MacroResults, WeeklyDiet } from '@/types';
import { sampleWeeklyDiets } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

export default function NutritionPage() {
  const [macros, setMacros] = useState<MacroResults | null>(null);
  const [showDiet, setShowDiet] = useState(false);
  const [currentDiet, setCurrentDiet] = useState<WeeklyDiet | null>(null);
  const { toast } = useToast();

  const handleMacrosCalculated = (calculatedMacros: MacroResults) => {
    setMacros(calculatedMacros);
    setShowDiet(false); // Oculta la dieta anterior si se recalculan los macros
    
    const goal = calculatedMacros.goal as keyof typeof sampleWeeklyDiets;
    const usesWhey = !!(calculatedMacros.wheyProtein && calculatedMacros.wheyProtein > 0);
    const dietOptions = sampleWeeklyDiets[goal]?.[usesWhey ? 'withWhey' : 'withoutWhey'] || [];
    
    if (dietOptions.length > 0) {
      // Selecciona una dieta aleatoria al calcular
      const randomIndex = Math.floor(Math.random() * dietOptions.length);
      setCurrentDiet(dietOptions[randomIndex]);
    } else {
      setCurrentDiet(null);
    }
  };
  
  const handleShowSampleDiet = () => {
    if (!macros) return;

    if (showDiet) {
        setShowDiet(false);
        return;
    }

    if (currentDiet) {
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
            Calcula tus macros y explora planes de dieta de ejemplo.
          </p>
        </div>
      </div>

      <MacroCalculator onMacrosCalculated={handleMacrosCalculated} />

      {macros && (
        <div className="flex justify-center gap-4 flex-wrap">
            <Button onClick={handleShowSampleDiet} variant="secondary">
                {showDiet ? "Ocultar Dieta de Ejemplo" : "Mostrar Dieta de Ejemplo"}
            </Button>
            {showDiet && getDietOptionsCount() > 1 && (
              <Button variant="outline" onClick={handleNewDietRequest}>
                Ver Otra Dieta de Ejemplo
              </Button>
            )}
        </div>
      )}
      
      {showDiet && currentDiet && (
        <WeeklyDietGenerator 
          plan={currentDiet} 
          isGeneratedByAI={false}
          wheyInfo={macros && macros.wheyProtein ? { protein: macros.wheyProtein, calories: macros.wheyCalories || 0 } : undefined}
        />
      )}
      
    </div>
  );
}
