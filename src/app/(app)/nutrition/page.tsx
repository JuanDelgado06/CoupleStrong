import { MacroCalculator } from '@/components/nutrition/macro-calculator';
import { RecipeGenerator } from '@/components/nutrition/recipe-generator';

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
        <RecipeGenerator />
      </div>

      <MacroCalculator />
    </div>
  );
}
