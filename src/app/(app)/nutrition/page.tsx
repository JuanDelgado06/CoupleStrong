'use client';

import { MacroCalculator } from '@/components/nutrition/macro-calculator';
import { RecipeGenerator } from '@/components/nutrition/recipe-generator';
import { useState } from 'react';

export default function NutritionPage() {
  const [macros, setMacros] = useState<{ calories: number; protein: number; carbs: number; fat: number; } | null>(null);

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
      
    </div>
  );
}
