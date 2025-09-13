
'use client';

import { MacroCalculator } from '@/components/nutrition/macro-calculator';
import { WeeklyDietGenerator } from '@/components/nutrition/weekly-diet-generator';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import type { MacroResults, WeeklyDiet } from '@/types';
import { sampleWeeklyDiets } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/context/user-context';

export default function NutritionPage() {
  const [lastCalculatedMacros, setLastCalculatedMacros] = useState<MacroResults | null>(null);
  const { toast } = useToast();
  const { currentUser, updateUser } = useUser();

  const handleMacrosCalculated = (calculatedMacros: MacroResults) => {
    setLastCalculatedMacros(calculatedMacros);
    
    if (!currentUser) return;

    const goal = calculatedMacros.goal as keyof typeof sampleWeeklyDiets;
    const dietKey = goal.replace(' ', '-') as keyof typeof sampleWeeklyDiets;
    const usesWhey = !!(calculatedMacros.wheyProtein && calculatedMacros.wheyProtein > 0);
    const dietOptions = sampleWeeklyDiets[dietKey]?.[usesWhey ? 'withWhey' : 'withoutWhey'] || [];
    
    if (dietOptions.length > 0) {
      const randomIndex = Math.floor(Math.random() * dietOptions.length);
      const newDiet = dietOptions[randomIndex];
      updateUser(currentUser.id, { currentDiet: newDiet });
    } else {
      updateUser(currentUser.id, { currentDiet: null });
      toast({
        variant: "destructive",
        title: "Sin dietas de ejemplo",
        description: "No se encontraron dietas de ejemplo para esta configuración.",
      });
    }
  };
  
  const handleNewDietRequest = () => {
    if (!lastCalculatedMacros || !currentUser?.currentDiet) return;

    const goal = lastCalculatedMacros.goal as keyof typeof sampleWeeklyDiets;
    const dietKey = goal.replace(' ', '-') as keyof typeof sampleWeeklyDiets;
    const usesWhey = !!(lastCalculatedMacros.wheyProtein && lastCalculatedMacros.wheyProtein > 0);
    const dietOptions = sampleWeeklyDiets[dietKey]?.[usesWhey ? 'withWhey' : 'withoutWhey'] || [];
    
    if (dietOptions.length > 1) {
      let newDiet;
      do {
        const randomIndex = Math.floor(Math.random() * dietOptions.length);
        newDiet = dietOptions[randomIndex];
      } while (newDiet.id === currentUser.currentDiet.id);
      updateUser(currentUser.id, { currentDiet: newDiet });
    } else {
      toast({
        title: "No hay más dietas",
        description: "Solo hay una dieta de ejemplo para esta configuración.",
      });
    }
  };

  const getDietOptionsCount = () => {
    if (!lastCalculatedMacros) return 0;
    const goal = lastCalculatedMacros.goal as keyof typeof sampleWeeklyDiets;
    const dietKey = goal.replace(' ', '-') as keyof typeof sampleWeeklyDiets;
    const usesWhey = !!(lastCalculatedMacros.wheyProtein && lastCalculatedMacros.wheyProtein > 0);
    return (sampleWeeklyDiets[dietKey]?.[usesWhey ? 'withWhey' : 'withoutWhey'] || []).length;
  }
  
  if (!currentUser) {
    return <div>Cargando perfil...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Centro de Nutrición de {currentUser.name}</h1>
          <p className="text-muted-foreground">
            Calcula tus macros y explora planes de dieta de ejemplo.
          </p>
        </div>
      </div>

      <MacroCalculator 
        key={currentUser.id} 
        user={currentUser} 
        onMacrosCalculated={handleMacrosCalculated} 
      />

      {currentUser.currentDiet && (
        <div className="flex justify-center gap-4 flex-wrap">
          <Button variant="outline" onClick={handleNewDietRequest} disabled={getDietOptionsCount() <= 1}>
            Ver Otra Dieta de Ejemplo
          </Button>
        </div>
      )}
      
      {currentUser.currentDiet && (
        <WeeklyDietGenerator 
          plan={currentUser.currentDiet}
          isGeneratedByAI={false}
          wheyInfo={currentUser.usesWhey && lastCalculatedMacros?.wheyProtein ? { protein: lastCalculatedMacros.wheyProtein, calories: lastCalculatedMacros.wheyCalories || 0 } : undefined}
        />
      )}
      
    </div>
  );
}
