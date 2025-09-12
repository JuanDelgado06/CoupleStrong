'use client';

import { MacroCalculator } from '@/components/nutrition/macro-calculator';
import { RecipeGenerator } from '@/components/nutrition/recipe-generator';
import { WeeklyDietGenerator } from '@/components/nutrition/weekly-diet-generator';
import { useState, useRef } from 'react';
import type { WeeklyDiet, WeeklyDietInput } from '@/types';
import { Button } from '@/components/ui/button';
import { generateWeeklyDiet } from '@/ai/flows/generate-weekly-diet';
import { analyzeNutritionLabel } from '@/ai/flows/analyze-nutrition-label';
import { useToast } from '@/hooks/use-toast';
import { Camera, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';

export default function NutritionPage() {
  const [macros, setMacros] = useState<{ calories: number; protein: number; carbs: number; fat: number; } | null>(null);
  const [wheyProtein, setWheyProtein] = useState<number>(0);
  const [wheyCalories, setWheyCalories] = useState<number>(0);
  const [plan, setPlan] = useState<WeeklyDiet | null>(null);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  const [isAnalyzingLabel, setIsAnalyzingLabel] = useState(false);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleGeneratePlan = async () => {
    if (!macros) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Calcula tus macros primero antes de generar un plan.',
      });
      return;
    }
    setIsGeneratingPlan(true);
    setPlan(null);
    try {
      const input: WeeklyDietInput = { ...macros };
      if (wheyProtein > 0 && wheyCalories > 0) {
        input.wheyProtein = wheyProtein;
        input.wheyCalories = wheyCalories;
      }
      const result = await generateWeeklyDiet(input);
      setPlan(result);
    } catch (error) {
      console.error('Failed to generate diet plan:', error);
      toast({
        variant: 'destructive',
        title: 'Falló la Generación',
        description: 'No se pudo generar el plan de dieta. Por favor, inténtalo de nuevo.',
      });
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsAnalyzingLabel(true);
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const photoDataUri = reader.result as string;
      try {
        const result = await analyzeNutritionLabel({ photoDataUri });
        setWheyProtein(result.proteinGrams);
        setWheyCalories(result.calories);
        toast({
            title: 'Análisis Completo',
            description: `Se detectaron ${result.proteinGrams}g de proteína y ${result.calories} calorías.`,
        });
      } catch (error) {
        console.error('Failed to analyze nutrition label:', error);
        toast({
          variant: 'destructive',
          title: 'Falló el Análisis',
          description: 'No se pudo analizar la etiqueta nutricional. Por favor, inténtalo de nuevo con una imagen más clara.',
        });
      } finally {
        setIsAnalyzingLabel(false);
      }
    };
     reader.onerror = (error) => {
        console.error('Error reading file:', error);
        toast({
            variant: 'destructive',
            title: 'Error de Archivo',
            description: 'No se pudo leer la imagen seleccionada.',
        });
        setIsAnalyzingLabel(false);
    };
  };

  const planKey = macros ? Object.values(macros).join('-') : 'no-plan';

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
      
      <Card>
        <CardContent className="p-6 space-y-6">
          <div className="space-y-2">
            <Label className="text-lg font-headline">¿Consumes Proteína de Suero?</Label>
             <p className="text-sm text-muted-foreground">
                Si consumes batidos de proteína, indica aquí los gramos y calorías que te aportan, o sube una foto de la etiqueta.
            </p>
            <div className="flex items-center gap-4">
                <div className="space-y-2">
                    <Label htmlFor="wheyProtein">Proteína (g)</Label>
                    <Input 
                        id="wheyProtein" 
                        type="number" 
                        value={wheyProtein || ''} 
                        onChange={(e) => setWheyProtein(parseInt(e.target.value) || 0)}
                        placeholder="ej: 25"
                        disabled={isAnalyzingLabel}
                        className="max-w-[120px]"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="wheyCalories">Calorías</Label>
                    <Input 
                        id="wheyCalories" 
                        type="number" 
                        value={wheyCalories || ''} 
                        onChange={(e) => setWheyCalories(parseInt(e.target.value) || 0)}
                        placeholder="ej: 120"
                        disabled={isAnalyzingLabel}
                        className="max-w-[120px]"
                    />
                </div>
                <div className="self-end">
                    <Button variant="outline" size="icon" onClick={() => fileInputRef.current?.click()} disabled={isAnalyzingLabel}>
                        {isAnalyzingLabel ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />}
                        <span className="sr-only">Analizar etiqueta nutricional</span>
                    </Button>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        accept="image/*"
                    />
                </div>
            </div>
          </div>

          <div className="flex justify-center">
            <Button onClick={handleGeneratePlan} size="lg" disabled={isGeneratingPlan}>
              {isGeneratingPlan ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generando...
                </>
              ) : (
                'Generar mi plan de dieta'
              )}
            </Button>
          </div>
        </CardContent>
      </Card>


      <WeeklyDietGenerator key={planKey} plan={plan} />
    </div>
  );
}
