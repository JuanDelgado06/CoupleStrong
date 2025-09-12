'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Salad } from 'lucide-react';
import type { WeeklyDiet } from '@/types';
import { Loader2 } from 'lucide-react';

type WeeklyDietGeneratorProps = {
  plan: WeeklyDiet | null;
};

export function WeeklyDietGenerator({ plan }: WeeklyDietGeneratorProps) {

  if (!plan) {
    return null;
  }
  
  return (
    <Card>
        <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <CardTitle className="font-headline text-2xl flex items-center gap-2">
                    <Salad />
                    Tu Plan de Dieta Semanal Sugerido
                    </CardTitle>
                    <CardDescription>
                    Este es un plan de dieta de ejemplo generado por IA basado en tus macros. ¡La consistencia es la clave!
                    </CardDescription>
                </div>
            </div>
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
