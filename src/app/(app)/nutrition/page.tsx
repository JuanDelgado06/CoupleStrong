'use client';

import { MacroCalculator } from '@/components/nutrition/macro-calculator';
import { RecipeGenerator } from '@/components/nutrition/recipe-generator';
import { WeeklyDietGenerator } from '@/components/nutrition/weekly-diet-generator';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function NutritionPage() {
  const [macros, setMacros] = useState({ calories: 2200, protein: 165, carbs: 220, fat: 73 });
  const [showDietPlan, setShowDietPlan] = useState(false);

  const handleGeneratePlan = () => {
    setShowDietPlan(true);
  };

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
      
      <div className="text-center">
        <Button onClick={handleGeneratePlan} size="lg">Generar mi plan de dieta semanal</Button>
      </div>

      {showDietPlan && <WeeklyDietGenerator macros={macros} />}
    </div>
  );
}
