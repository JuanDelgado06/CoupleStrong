'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Salad } from 'lucide-react';
import { useState } from 'react';

type MealPlan = {
  breakfast: string;
  lunch: string;
  dinner: string;
};

type WeeklyDiet = {
  [key: string]: MealPlan;
};

type WeeklyDietGeneratorProps = {
    macros: {
        calories: number;
        protein: number;
        carbs: number;
        fat: number;
    }
}

export function WeeklyDietGenerator({ macros }: WeeklyDietGeneratorProps) {
  const [plan, setPlan] = useState<WeeklyDiet | null>(null);

  const generateDynamicPlan = () => {
    const { calories, protein, carbs, fat } = macros;
    
    const breakfastCalories = calories * 0.25;
    const lunchCalories = calories * 0.35;
    const dinnerCalories = calories * 0.40;
    
    const breakfastProtein = protein * 0.25;
    const lunchProtein = protein * 0.40;
    const dinnerProtein = protein * 0.35;

    const basePlan: WeeklyDiet = {
      lunes: {
        breakfast: `Avena con frutas (~${Math.round(breakfastCalories)} kcal, ~${Math.round(breakfastProtein)}g proteína)`,
        lunch: `Pechuga de pollo a la plancha, quinoa y ensalada (~${Math.round(lunchCalories)} kcal, ~${Math.round(lunchProtein)}g proteína)`,
        dinner: `Salmón al horno con espárragos y batata (~${Math.round(dinnerCalories)} kcal, ~${Math.round(dinnerProtein)}g proteína)`,
      },
      martes: {
        breakfast: `Yogur griego con nueces y plátano (~${Math.round(breakfastCalories)} kcal, ~${Math.round(breakfastProtein)}g proteína)`,
        lunch: `Ensalada de lentejas con verduras (~${Math.round(lunchCalories)} kcal, ~${Math.round(lunchProtein)}g proteína)`,
        dinner: `Ternera magra salteada con brócoli y arroz integral (~${Math.round(dinnerCalories)} kcal, ~${Math.round(dinnerProtein)}g proteína)`,
      },
      miércoles: {
        breakfast: `Tostada integral con aguacate y huevo (~${Math.round(breakfastCalories)} kcal, ~${Math.round(breakfastProtein)}g proteína)`,
        lunch: `Restos del salteado de ternera (~${Math.round(lunchCalories)} kcal, ~${Math.round(lunchProtein)}g proteína)`,
        dinner: `Pimientos rellenos de pavo y quinoa (~${Math.round(dinnerCalories)} kcal, ~${Math.round(dinnerProtein)}g proteína)`,
      },
      jueves: {
        breakfast: `Batido de proteínas con espinacas y plátano (~${Math.round(breakfastCalories)} kcal, ~${Math.round(breakfastProtein)}g proteína)`,
        lunch: `Ensalada César con pollo a la parrilla (~${Math.round(lunchCalories)} kcal, ~${Math.round(lunchProtein)}g proteína)`,
        dinner: `Bacalao al vapor con judías verdes (~${Math.round(dinnerCalories)} kcal, ~${Math.round(dinnerProtein)}g proteína)`,
      },
      viernes: {
        breakfast: `Avena nocturna con mango y coco (~${Math.round(breakfastCalories)} kcal, ~${Math.round(breakfastProtein)}g proteína)`,
        lunch: `Wrap integral con hummus y pavo (~${Math.round(lunchCalories)} kcal, ~${Math.round(lunchProtein)}g proteína)`,
        dinner: `Pizza casera con base de coliflor (~${Math.round(dinnerCalories)} kcal, ~${Math.round(dinnerProtein)}g proteína)`,
      },
      sábado: {
        breakfast: `Panqueques de avena y plátano (~${Math.round(breakfastCalories)} kcal, ~${Math.round(breakfastProtein)}g proteína)`,
        lunch: `Hamburguesa de frijoles negros con ensalada (~${Math.round(lunchCalories)} kcal, ~${Math.round(lunchProtein)}g proteína)`,
        dinner: `Noche de fajitas con pollo y pimientos (~${Math.round(dinnerCalories)} kcal, ~${Math.round(dinnerProtein)}g proteína)`,
      },
      domingo: {
        breakfast: `Huevos revueltos con espinacas (~${Math.round(breakfastCalories)} kcal, ~${Math.round(breakfastProtein)}g proteína)`,
        lunch: `Sopa de pollo y verduras casera (~${Math.round(lunchCalories)} kcal, ~${Math.round(lunchProtein)}g proteína)`,
        dinner: `Pollo asado con puré de coliflor (~${Math.round(dinnerCalories)} kcal, ~${Math.round(dinnerProtein)}g proteína)`,
      },
    };
    setPlan(basePlan);
  };

  return (
    <>
      <div className="text-center">
        <Button onClick={generateDynamicPlan} size="lg">Generar mi plan de dieta semanal</Button>
      </div>
      {plan && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-2">
              <Salad />
              Tu Plan de Dieta Semanal Sugerido
            </CardTitle>
            <CardDescription>
              Este es un plan de ejemplo basado en tus macros. Los valores son estimaciones para guiarte.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
            {Object.entries(plan).map(([day, meals], index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="font-headline text-lg capitalize">
                    {day}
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
