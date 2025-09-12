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
import { sampleWeeklyDiet } from '@/lib/data';

type MealPlan = {
  breakfast: string;
  lunch: string;
  dinner: string;
};

type WeeklyDiet = {
  [key: string]: MealPlan;
};

export function WeeklyDietGenerator() {
  const [plan, setPlan] = useState<WeeklyDiet | null>(null);

  const generatePlan = () => {
    setPlan(sampleWeeklyDiet);
  };

  return (
    <>
      <div className="text-center">
        <Button onClick={generatePlan} size="lg">Generar plan de dieta semanal de ejemplo</Button>
      </div>
      {plan && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-2">
              <Salad />
              Tu Plan de Dieta Semanal Sugerido
            </CardTitle>
            <CardDescription>
              Este es un plan de dieta de ejemplo. Utiliza tus macros calculados para ajustar el tamaño de las porciones y alcanzar tus objetivos. ¡La consistencia es la clave!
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
