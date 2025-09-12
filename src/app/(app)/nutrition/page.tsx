import { MacroCalculator } from '@/components/nutrition/macro-calculator';
import { RecipeGenerator } from '@/components/nutrition/recipe-generator';
import { WeeklyDietGenerator } from '@/components/nutrition/weekly-diet-generator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { sampleWeeklyDiet } from '@/lib/data';

export default function NutritionPage() {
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

      <MacroCalculator />

      <WeeklyDietGenerator />
    </div>
  );
}
