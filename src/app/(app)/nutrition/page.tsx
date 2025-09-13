'use client';

import { MacroCalculator } from '@/components/nutrition/macro-calculator';
import { WeeklyDietGenerator } from '@/components/nutrition/weekly-diet-generator';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import type { MacroResults, WeeklyDiet } from '@/types';
import { sampleWeeklyDiets } from '@/lib/data';

export default function NutritionPage() {
  const [macros, setMacros] = useState<MacroResults | null>(null);
  const [showDiet, setShowDiet] = useState(false);
  const [currentDiet, setCurrentDiet] = useState<WeeklyDiet | null>(null);
  const [availableDiets, setAvailableDiets] = useState<WeeklyDiet[]>([]);


  const selectInitialDiet = (calculatedMacros: MacroResults) => {
    const goal = calculatedMacros.goal as keyof typeof sampleWeeklyDiets;
    const usesWhey = !!(calculatedMacros.wheyProtein && calculatedMacros.wheyProtein > 0);
    
    let dietOptions = sampleWeeklyDiets[goal]?.[usesWhey ? 'withWhey' : 'withoutWhey'] || [];
    if (dietOptions.length === 0) {
      dietOptions = sampleWeeklyDiets[goal]?.[usesWhey ? 'withoutWhey' : 'withWhey'] || [];
    }

    setAvailableDiets(dietOptions);

    if (dietOptions.length > 0) {
      setCurrentDiet(dietOptions[Math.floor(Math.random() * dietOptions.length)]);
    } else {
      setCurrentDiet(null);
    }
  };

  const handleMacrosCalculated = (calculatedMacros: MacroResults) => {
    setMacros(calculatedMacros);
    setShowDiet(false);
    selectInitialDiet(calculatedMacros);
  };

  const handleNewDietRequest = () => {
    if (availableDiets.length > 1) {
      const otherDiets = availableDiets.filter(d => d.id !== currentDiet?.id);
      if (otherDiets.length > 0) {
        setCurrentDiet(otherDiets[Math.floor(Math.random() * otherDiets.length)]);
      } else {
        // This can happen if filter results in empty array, though logic should prevent it
        setCurrentDiet(availableDiets[Math.floor(Math.random() * availableDiets.length)]);
      }
    }
  };

  const toggleShowDiet = () => {
    setShowDiet(prev => !prev);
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
            {showDiet && availableDiets.length > 1 && (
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
