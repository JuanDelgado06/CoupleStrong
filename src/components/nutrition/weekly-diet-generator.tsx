'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { AlertCircle, Salad, Wand2 } from 'lucide-react';
import type { WeeklyDiet } from '@/types';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

type WeeklyDietGeneratorProps = {
  plan: WeeklyDiet | null;
  wheyInfo?: { protein: number; calories: number };
  isGeneratedByAI?: boolean;
};

export function WeeklyDietGenerator({ plan, wheyInfo, isGeneratedByAI = false }: WeeklyDietGeneratorProps) {
  if (!plan) {
    return null;
  }

  const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  // Filtramos la propiedad 'id' para que no se muestre como un día más
  const days = Object.entries(plan).filter(([key]) => key !== 'id' && typeof (plan as any)[key] === 'object');

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="font-headline text-2xl flex items-center gap-2">
              {isGeneratedByAI ? <Wand2 /> : <Salad />}
              {isGeneratedByAI ? 'Tu Plan de Dieta Personalizado' : 'Ejemplo de Plan de Dieta Semanal'}
            </CardTitle>
            <CardDescription>
              {isGeneratedByAI 
                ? "Este plan ha sido generado por IA específicamente para tus macros."
                : "Este es un plan de ejemplo basado en tu meta. ¡Puedes ajustarlo a tus preferencias!"
              }
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {wheyInfo && wheyInfo.protein > 0 && (
          <Alert className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Nota sobre Suplementos</AlertTitle>
            <AlertDescription>
              Este plan de dieta {isGeneratedByAI ? 'ha sido ajustado' : 'ha sido seleccionado'} considerando que ya consumes un suplemento que aporta <b>{wheyInfo.protein}g de proteína</b> y <b>{wheyInfo.calories} calorías</b>. Las comidas están ajustadas para complementar tu suplemento.
            </AlertDescription>
          </Alert>
        )}
        <Accordion type="single" collapsible className="w-full" defaultValue="lunes">
          {days.map(([day, meals]) => (
            <AccordionItem value={day} key={day}>
              <AccordionTrigger className="font-headline text-lg capitalize">
                {capitalize(day.replace('miercoles', 'miércoles'))}
              </AccordionTrigger>
              <AccordionContent>
                <div className="prose prose-stone dark:prose-invert max-w-none space-y-4">
                  <div>
                    <h4>Desayuno</h4>
                    <p className="whitespace-pre-wrap">{(meals as any).breakfast}</p>
                  </div>
                  <div>
                    <h4>Almuerzo</h4>
                    <p className="whitespace-pre-wrap">{(meals as any).lunch}</p>
                  </div>
                  <div>
                    <h4>Cena</h4>
                    <p className="whitespace-pre-wrap">{(meals as any).dinner}</p>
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
