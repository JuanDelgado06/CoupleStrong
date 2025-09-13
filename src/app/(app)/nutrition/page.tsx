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
    setShowDiet(false);
    setCurrentDiet(null);
  };
  
  const getNewSampleDiet = () => {
    if (!macros) return;
    
    const goal = macros.goal as keyof typeof sampleWeeklyDiets;
    const usesWhey = macros.wheyProtein && macros.wheyProtein > 0;
    
    const dietCategory = usesWhey ? 'withWhey' : 'withoutWhey';
    let dietOptions = sampleWeeklyDiets[goal][dietCategory];

    if (!dietOptions || dietOptions.length === 0) {
      const fallbackCategory = usesWhey ? 'withoutWhey' : 'withWhey';
      dietOptions = sampleWeeklyDiets[goal][fallbackCategory];
      if (!dietOptions || dietOptions.length === 0) return;
    };
    
    let newDiet: WeeklyDiet | undefined;
    if (dietOptions.length > 1 && currentDiet) {
        // Filter out the current diet by comparing their unique IDs
        const otherOptions = dietOptions.filter(d => d.id !== currentDiet.id);
        if (otherOptions.length > 0) {
          // If there are other options, pick one randomly
          newDiet = otherOptions[Math.floor(Math.random() * otherOptions.length)];
        } else {
          // This case happens if the only other option was the current diet.
          // We just pick any random diet from the original list.
          newDiet = dietOptions[Math.floor(Math.random() * dietOptions.length)];
        }
    } else {
        // If there's only one option, or no diet is currently shown, pick any.
        newDiet = dietOptions[Math.floor(Math.random() * dietOptions.length)];
    }
    
    setCurrentDiet(newDiet);

    if (!showDiet) {
        setShowDiet(true);
    }
  };

  const toggleShowDiet = () => {
    if (!showDiet) {
        getNewSampleDiet();
    } else {
        setShowDiet(false);
    }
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
            <Button onClick={toggleShowDiet}>
                {showDiet ? "Ocultar Dieta de Ejemplo" : "Mostrar Dieta de Ejemplo"}
            </Button>
            {showDiet && (
                <Button variant="outline" onClick={getNewSampleDiet}>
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
