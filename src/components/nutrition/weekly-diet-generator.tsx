'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Salad, Info } from 'lucide-react';
import type { WeeklyDiet } from '@/types';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

type WeeklyDietGeneratorProps = {
  plan: WeeklyDiet | null;
  wheyProtein?: number;
  wheyCalories?: number;
};

export function WeeklyDietGenerator({ plan, wheyProtein, wheyCalories }: WeeklyDietGeneratorProps) {

  if (!plan) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Plan no disponible</CardTitle>
                <CardDescription>No se pudo encontrar un plan de dieta de ejemplo para la meta seleccionada.</CardDescription>
            </CardHeader>
        </Card>
    );
  }
  
  const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  const showSupplementInfo = wheyProtein && wheyCalories && wheyProtein > 0 && wheyCalories > 0;

  return (
    <Card>
        <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <CardTitle className="font-headline text-2xl flex items-center gap-2">
                    <Salad />
                    Plan de Dieta Semanal de Ejemplo
                    </CardTitle>
                    <CardDescription>
                    Este es un plan de dieta de ejemplo basado en tu meta. Puedes ajustarlo a tus preferencias. ¡La consistencia es la clave!
                    </CardDescription>
                </div>
            </div>
             {showSupplementInfo && (
                <Alert className="mt-4">
                    <Info className="h-4 w-4" />
                    <AlertTitle>Nota sobre Suplementos</AlertTitle>
                    <AlertDescription>
                        Este plan de dieta ya ha sido ajustado. Se ha descontado tu batido de <b>{wheyCalories} kcal</b> y <b>{wheyProtein}g de proteína</b> de los totales diarios. ¡No olvides tomarlo!
                    </AlertDescription>
                </Alert>
             )}
        </CardHeader>
        <CardContent>
            <Accordion type="single" collapsible className="w-full" defaultValue="lunes">
            {Object.entries(plan).map(([day, meals]) => (
                <AccordionItem value={day} key={day}>
                <AccordionTrigger className="font-headline text-lg capitalize">
                    {capitalize(day.replace('miercoles', 'miércoles'))}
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
