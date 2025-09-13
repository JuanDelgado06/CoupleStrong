'use client';

import { MacroCalculator } from '@/components/nutrition/macro-calculator';
import { WeeklyDietDisplay } from '@/components/nutrition/weekly-diet-display';
import { Button } from '@/components/ui/button';
import { sampleWeeklyDiet } from '@/lib/data';
import { useState } from 'react';

export default function NutritionPage() {
  const [macros, setMacros] = useState<{ calories: number; protein: number; carbs: number; fat: number; } | null>(null);
  const [showDiet, setShowDiet] = useState(false);

  const handleMacrosCalculated = (calculatedMacros: { calories: number; protein: number; carbs: number; fat: number; }) => {
    setMacros(calculatedMacros);
    setShowDiet(false); // Ocultar dieta si se recalculan los macros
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
        <div className="flex gap-2">
        </div>
      </div>

      <MacroCalculator onMacrosCalculated={handleMacrosCalculated} />

      {macros && (
        <div className="flex justify-center">
            <Button onClick={() => setShowDiet(!showDiet)}>
                {showDiet ? 'Ocultar' : 'Mostrar'} Dieta de Ejemplo
            </Button>
        </div>
      )}

      {showDiet && <WeeklyDietDisplay plan={sampleWeeklyDiet} />}
      
    </div>
  );
}
