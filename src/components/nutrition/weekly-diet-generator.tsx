'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { sampleWeeklyDiet } from '@/lib/data';
import { Salad } from 'lucide-react';

export function WeeklyDietGenerator() {
  const plan = sampleWeeklyDiet;

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center gap-2">
          <Salad />
          Ejemplo de Plan de Dieta Semanal
        </CardTitle>
        <CardDescription>
          Aquí tienes un ejemplo de un plan de comidas balanceado para inspirarte durante la semana.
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
  );
}
