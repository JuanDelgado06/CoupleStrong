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

// Valores de macronutrientes por 100g para alimentos comunes
const foodData = {
  oats: { protein: 17, carbs: 66, fat: 7 }, // Avena
  chickenBreast: { protein: 31, carbs: 0, fat: 3.6 }, // Pechuga de pollo
  salmon: { protein: 20, carbs: 0, fat: 13 }, // Salmón
  greekYogurt: { protein: 10, carbs: 3.6, fat: 5 }, // Yogur griego
  lentils: { protein: 9, carbs: 20, fat: 0.4 }, // Lentejas (cocidas)
  leanBeef: { protein: 26, carbs: 0, fat: 15 }, // Ternera magra
  egg: { protein: 13, carbs: 1.1, fat: 11 }, // Huevo
  quinoa: { protein: 4.4, carbs: 21, fat: 1.9 }, // Quinoa (cocida)
  brownRice: { protein: 2.6, carbs: 23, fat: 0.9 }, // Arroz integral (cocido)
  sweetPotato: { protein: 1.6, carbs: 20, fat: 0.1 }, // Batata
  turkeyMince: { protein: 29, carbs: 0, fat: 8 }, // Carne picada de pavo
  cod: { protein: 20, carbs: 0, fat: 0.7 }, // Bacalao
  wholeWheatWrap: { protein: 9, carbs: 46, fat: 5 }, // Tortilla integral
  blackBeans: { protein: 21, carbs: 62, fat: 1.4 }, // Frijoles negros
};

export function WeeklyDietGenerator({ macros }: WeeklyDietGeneratorProps) {
  const [plan, setPlan] = useState<WeeklyDiet | null>(null);

  const generateDynamicPlan = () => {
    const { protein, carbs } = macros;
    
    // Distribución de macros por comida (aproximado)
    const breakfastProtein = protein * 0.25;
    const lunchProtein = protein * 0.40;
    const dinnerProtein = protein * 0.35;
    
    const breakfastCarbs = carbs * 0.30;
    const lunchCarbs = carbs * 0.40;
    const dinnerCarbs = carbs * 0.30;

    // Calcula gramos de alimentos
    const getGrams = (totalMacro: number, foodMacroPer100g: number) => {
        if (foodMacroPer100g === 0) return 0;
        return Math.round((totalMacro / foodMacroPer100g) * 100 / 5) * 5; // Redondear al 5 más cercano
    }

    const basePlan: WeeklyDiet = {
      lunes: {
        breakfast: `Avena (${getGrams(breakfastCarbs, foodData.oats.carbs)}g) con frutas y un puñado de almendras.`,
        lunch: `Pechuga de pollo (${getGrams(lunchProtein, foodData.chickenBreast.protein)}g) a la plancha, Quinoa (${getGrams(lunchCarbs, foodData.quinoa.carbs)}g) y ensalada.`,
        dinner: `Salmón (${getGrams(dinnerProtein, foodData.salmon.protein)}g) al horno con espárragos y Batata (${getGrams(dinnerCarbs, foodData.sweetPotato.carbs)}g).`,
      },
      martes: {
        breakfast: `Yogur griego (${getGrams(breakfastProtein, foodData.greekYogurt.protein)}g) con nueces y plátano.`,
        lunch: `Ensalada de Lentejas (${getGrams(lunchCarbs, foodData.lentils.carbs)}g) con verduras.`,
        dinner: `Ternera magra (${getGrams(dinnerProtein, foodData.leanBeef.protein)}g) salteada con brócoli y Arroz integral (${getGrams(dinnerCarbs, foodData.brownRice.carbs)}g).`,
      },
      miércoles: {
        breakfast: `Tostada integral con aguacate y Huevo (${getGrams(breakfastProtein, foodData.egg.protein)}g).`,
        lunch: `Restos del salteado de ternera.`,
        dinner: `Pimientos rellenos de Pavo molido (${getGrams(dinnerProtein, foodData.turkeyMince.protein)}g) y Quinoa (${getGrams(dinnerCarbs, foodData.quinoa.carbs)}g).`,
      },
      jueves: {
        breakfast: `Batido de proteínas (1 scoop) con espinacas y plátano.`,
        lunch: `Ensalada César con Pollo a la parrilla (${getGrams(lunchProtein, foodData.chickenBreast.protein)}g).`,
        dinner: `Bacalao (${getGrams(dinnerProtein, foodData.cod.protein)}g) al vapor con judías verdes y Arroz integral (${getGrams(dinnerCarbs, foodData.brownRice.carbs)}g).`,
      },
      viernes: {
        breakfast: `Avena nocturna (${getGrams(breakfastCarbs, foodData.oats.carbs)}g) con mango y coco.`,
        lunch: `Wrap integral (${getGrams(lunchCarbs, foodData.wholeWheatWrap.carbs)}g) con hummus y pavo.`,
        dinner: `Pizza casera con base de coliflor y Pechuga de pollo (${getGrams(dinnerProtein, foodData.chickenBreast.protein)}g).`,
      },
      sábado: {
        breakfast: `Panqueques de Avena (${getGrams(breakfastCarbs, foodData.oats.carbs)}g) y plátano.`,
        lunch: `Hamburguesa de Frijoles negros (${getGrams(lunchProtein, foodData.blackBeans.protein)}g) con ensalada.`,
        dinner: `Fajitas con Pollo (${getGrams(dinnerProtein, foodData.chickenBreast.protein)}g), pimientos y cebollas.`,
      },
      domingo: {
        breakfast: `Huevos revueltos (${getGrams(breakfastProtein, foodData.egg.protein)}g) con espinacas.`,
        lunch: `Sopa de pollo y verduras casera.`,
        dinner: `Pollo asado (${getGrams(dinnerProtein, foodData.chickenBreast.protein)}g) con puré de coliflor.`,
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
              Este es un plan de ejemplo basado en tus macros. Los gramos son estimaciones para guiarte.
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
