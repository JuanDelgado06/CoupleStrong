'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  generateRecipeSuggestions,
  RecipeSuggestionsInput,
  RecipeSuggestionsOutput,
} from '@/ai/flows/recipe-suggestions';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { z } from 'zod';

const RecipeSchema = z.object({
  name: z.string().describe('The name of the recipe.'),
  ingredients: z.string().describe('The full list of ingredients for the recipe.'),
  instructions: z.string().describe('The instructions for preparing the recipe.'),
  'macronutrient breakdown': z.string().describe('The macronutrient breakdown of the recipe')
});
type Recipe = z.infer<typeof RecipeSchema>;

export function RecipeGenerator() {
  const [form, setForm] = useState<RecipeSuggestionsInput>({
    macronutrientTargets: {
      calories: 500,
      protein: 40,
      carbohydrates: 50,
      fat: 15,
    },
    excludedIngredients: 'nueces',
    substituteIngredients: 'lácteos:leche de avena',
  });
  const [generatedRecipes, setGeneratedRecipes] = useState<Recipe[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsLoading(true);
    setGeneratedRecipes(null);
    try {
      const result = await generateRecipeSuggestions(form);
      if (result && result.recipeSuggestions) {
        // Validate and filter recipes strictly before setting the state
        const validRecipes = result.recipeSuggestions
          .filter(Boolean) // Remove any null/undefined entries
          .map(recipe => {
            const parsed = RecipeSchema.safeParse(recipe);
            return parsed.success ? parsed.data : null;
          })
          .filter(Boolean) as Recipe[]; // Filter out unsuccessful parses and assert type

        setGeneratedRecipes(validRecipes);
      } else {
        setGeneratedRecipes([]);
      }
    } catch (error) {
      console.error('Failed to generate recipes:', error);
      toast({
        variant: 'destructive',
        title: 'Falló la Generación',
        description: 'No se pudieron generar las recetas. Por favor, inténtalo de nuevo.',
      });
    } finally {
      setIsLoading(false);
      setIsOpen(false);
    }
  };

  const handleInputChange = (field: keyof RecipeSuggestionsInput, value: any) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };
  
  const handleMacroChange = (field: keyof RecipeSuggestionsInput['macronutrientTargets'], value: any) => {
    setForm((prev) => ({
      ...prev,
      macronutrientTargets: {
        ...prev.macronutrientTargets,
        [field]: parseInt(value) || 0,
      },
    }));
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button>
            <Wand2 className="mr-2 h-4 w-4" />
            Sugerir Recetas
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-headline">Obtener Ideas de Recetas</DialogTitle>
            <DialogDescription>
              Completa tus objetivos y deja que la IA sugiera comidas deliciosas.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="calories">Calorías</Label>
                    <Input id="calories" type="number" value={form.macronutrientTargets.calories} onChange={e => handleMacroChange('calories', e.target.value)} />
                </div>
                <div>
                    <Label htmlFor="protein">Proteína (g)</Label>
                    <Input id="protein" type="number" value={form.macronutrientTargets.protein} onChange={e => handleMacroChange('protein', e.target.value)} />
                </div>
                 <div>
                    <Label htmlFor="carbs">Carbs (g)</Label>
                    <Input id="carbs" type="number" value={form.macronutrientTargets.carbohydrates} onChange={e => handleMacroChange('carbohydrates', e.target.value)} />
                </div>
                 <div>
                    <Label htmlFor="fat">Grasa (g)</Label>
                    <Input id="fat" type="number" value={form.macronutrientTargets.fat} onChange={e => handleMacroChange('fat', e.target.value)} />
                </div>
            </div>
            <div>
              <Label htmlFor="excluded">Excluir Ingredientes</Label>
              <Input
                id="excluded"
                value={form.excludedIngredients}
                onChange={(e) => handleInputChange('excludedIngredients', e.target.value)}
                placeholder="ej: cacahuetes, mariscos"
              />
            </div>
            <div>
              <Label htmlFor="substitute">Sustituir</Label>
              <Input
                id="substitute"
                value={form.substituteIngredients}
                onChange={(e) => handleInputChange('substituteIngredients', e.target.value)}
                placeholder="ej: mantequilla:aceite de oliva"
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleGenerate} disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Sugerir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {isLoading && (
        <Card>
            <CardHeader>
                <CardTitle>Cocinando ideas...</CardTitle>
                <CardDescription>La IA está buscando las recetas perfectas.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center items-center p-12">
                <Loader2 className="h-12 w-12 animate-spin text-primary"/>
            </CardContent>
        </Card>
      )}

      {generatedRecipes && generatedRecipes.length > 0 && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Sugerencias de Recetas</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {generatedRecipes.map((recipe, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger className="font-headline text-lg">
                      {recipe.name}
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="prose prose-stone dark:prose-invert max-w-none space-y-4">
                          <div>
                              <h4>Ingredientes</h4>
                              <p className="whitespace-pre-wrap">{recipe.ingredients}</p>
                          </div>
                          <div>
                              <h4>Instrucciones</h4>
                              <p className="whitespace-pre-wrap">{recipe.instructions}</p>
                          </div>
                          <div>
                              <h4>Macros</h4>
                              <p className="whitespace-pre-wrap">{recipe['macronutrient breakdown']}</p>
                          </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
            </Accordion>
          </CardContent>
        </Card>
      )}
    </>
  );
}
