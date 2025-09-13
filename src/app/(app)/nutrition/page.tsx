'use client';

import { MacroCalculator } from '@/components/nutrition/macro-calculator';
import { WeeklyDietGenerator } from '@/components/nutrition/weekly-diet-generator';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import type { MacroResults, WeeklyDiet } from '@/types';
import { sampleWeeklyDiets } from '@/lib/data';

export default function NutritionPage() {
  const [macros, setMacros] = useState<MacroResults | null>(null);
  const [showDiet, setShowDiet] = useState(false);
  const [currentDiet, setCurrentDiet] = useState<WeeklyDiet | null>(null);

  const handleMacrosCalculated = (calculatedMacros: MacroResults) => {
    setMacros(calculatedMacros);
    setShowDiet(false); // Ocultar dieta anterior al recalcular
    
    const goal = calculatedMacros.goal as keyof typeof sampleWeeklyDiets;
    const usesWhey = !!(calculatedMacros.wheyProtein && calculatedMacros.wheyProtein > 0);
    const dietOptions = sampleWeeklyDiets[goal]?.[usesWhey ? 'withWhey' : 'withoutWhey'] || [];

    if (dietOptions.length > 0) {
      setCurrentDiet(dietOptions[Math.floor(Math.random() * dietOptions.length)]);
    } else {
      setCurrentDiet(null);
    }
  };

  const handleNewDietRequest = () => {
    if (!macros || !currentDiet) return;

    const goal = macros.goal as keyof typeof sampleWeeklyDiets;
    const usesWhey = !!(macros.wheyProtein && macros.wheyProtein > 0);
    const dietOptions = sampleWeeklyDiets[goal]?.[usesWhey ? 'withWhey' : 'withoutWhey'] || [];
    
    if (dietOptions.length > 1) {
      const otherDiets = dietOptions.filter(d => d.id !== currentDiet.id);
      setCurrentDiet(otherDiets[Math.floor(Math.random() * otherDiets.length)]);
    }
  };

  const toggleShowDiet = () => {
    setShowDiet(prev => !prev);
  }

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
            Alimenta tus metas con elecciones nutricionales inteligentes.
          </p>
        </div>
      </div>

      <MacroCalculator onMacrosCalculated={handleMacrosCalculated} />

      {macros && (
        <div className="flex justify-center gap-4">
            <Button onClick={toggleShowDiet} disabled={!currentDiet}>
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
          wheyInfo={macros && macros.wheyProtein ? { protein: macros.wheyProtein, calories: macros.wheyCalories || 0 } : undefined}
        />
      )}
      
    </div>
  );
}
