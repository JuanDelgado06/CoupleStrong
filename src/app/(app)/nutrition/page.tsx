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

  const handleMacrosCalculated = (calculatedMacros: MacroResults) => {
    setMacros(calculatedMacros);
    setShowDiet(false);
  };

  const selectedDiet = macros ? sampleWeeklyDiets[macros.goal as keyof typeof sampleWeeklyDiets] : null;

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
            <Button onClick={() => setShowDiet(prev => !prev)}>
                {showDiet ? "Ocultar Dieta de Ejemplo" : "Mostrar Dieta de Ejemplo"}
            </Button>
        </div>
      )}
      
      {showDiet && selectedDiet && (
        <WeeklyDietGenerator 
          plan={selectedDiet} 
          wheyInfo={macros && macros.wheyProtein ? { protein: macros.wheyProtein, calories: macros.wheyCalories || 0 } : undefined}
        />
      )}
      
    </div>
  );
}
