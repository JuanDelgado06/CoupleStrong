'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  generateWeeklyDietPlan,
  WeeklyDietPlanInput,
  WeeklyDietPlanOutput,
} from '@/ai/flows/weekly-diet-plan';
import { Loader2, Wand2, Salad } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
  } from '@/components/ui/dialog';

export function WeeklyDietGenerator() {
  const [form, setForm] = useState<WeeklyDietPlanInput>({
    calories: 2200,
    protein: 165,
    carbohydrates: 220,
    fat: 73,
    dietaryRestrictions: 'ninguna',
  });
  const [generatedPlan, setGeneratedPlan] = useState<WeeklyDietPlanOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsLoading(true);
    setGeneratedPlan(null);
    setIsOpen(false);
    try {
      const result = await generateWeeklyDietPlan(form);
      setGeneratedPlan(result);
    } catch (error) {
      console.error('Failed to generate diet plan:', error);
      toast({
        variant: 'destructive',
        title: 'Falló la Generación',
        description: 'No se pudo generar el plan de dieta. Por favor, inténtalo de nuevo.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: keyof WeeklyDietPlanInput, value: any) => {
    const numericFields = ['calories', 'protein', 'carbohydrates', 'fat'];
    if (numericFields.includes(field)) {
        setForm((prev) => ({ ...prev, [field]: parseInt(value) || 0 }));
    } else {
        setForm((prev) => ({ ...prev, [field]: value }));
    }
  };
  

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Generador de Plan de Dieta Semanal</CardTitle>
          <CardDescription>
            Usa la IA para crear un plan de comidas para toda la semana basado en tus macros. Puedes ajustar los valores a continuación o usar los calculados arriba.
          </CardDescription>
        </CardHeader>
        <CardContent>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
            <Button>
                <Wand2 className="mr-2 h-4 w-4" />
                Generar Plan de Dieta
            </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-headline">Generar Plan Semanal</DialogTitle>
            <DialogDescription>
              Confirma tus macros y cualquier restricción para obtener tu plan de comidas.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="calories">Calorías</Label>
                    <Input id="calories" type="number" value={form.calories} onChange={e => handleInputChange('calories', e.target.value)} />
                </div>
                <div>
                    <Label htmlFor="protein">Proteína (g)</Label>
                    <Input id="protein" type="number" value={form.protein} onChange={e => handleInputChange('protein', e.target.value)} />
                </div>
                 <div>
                    <Label htmlFor="carbs">Carbs (g)</Label>
                    <Input id="carbs" type="number" value={form.carbohydrates} onChange={e => handleInputChange('carbohydrates', e.target.value)} />
                </div>
                 <div>
                    <Label htmlFor="fat">Grasa (g)</Label>
                    <Input id="fat" type="number" value={form.fat} onChange={e => handleInputChange('fat', e.target.value)} />
                </div>
            </div>
            <div>
              <Label htmlFor="restrictions">Restricciones Alimenticias</Label>
              <Input
                id="restrictions"
                value={form.dietaryRestrictions}
                onChange={(e) => handleInputChange('dietaryRestrictions', e.target.value)}
                placeholder="ej: vegetariano, sin gluten"
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleGenerate} disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Generar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
        </CardContent>
      </Card>
      
      {isLoading && (
        <Card className="mt-8">
            <CardHeader>
                <CardTitle>Creando tu plan de dieta...</CardTitle>
                <CardDescription>La IA está preparando un delicioso plan semanal para ti.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center items-center p-12">
                <Loader2 className="h-12 w-12 animate-spin text-primary"/>
            </CardContent>
        </Card>
      )}

      {generatedPlan && generatedPlan.weeklyPlan &&(
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-2">
                <Salad />
                Tu Plan de Dieta Semanal
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
              {Object.entries(generatedPlan.weeklyPlan).map(([day, meals], index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="font-headline text-lg capitalize">
                    {day.replace(/([A-Z])/g, ' $1').trim()}
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="prose prose-stone dark:prose-invert max-w-none space-y-4">
                        <div>
                            <h4>Desayuno</h4>
                            <p className="whitespace-pre-wrap">{meals.breakfast}</p>
                        </div>
                        <div>
                            <h4>Almuerzo</h4>
                            <p className="whitespace-pre-wrap">{meals.lunch}</p>
                        </div>
                        <div>
                            <h4>Cena</h4>
                            <p className="whitespace-pre-wrap">{meals.dinner}</p>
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
