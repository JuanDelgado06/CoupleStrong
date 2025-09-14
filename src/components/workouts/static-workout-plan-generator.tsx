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
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { useUser } from '@/context/user-context';
import { sampleWorkoutPlans } from '@/lib/data';
import type { SampleWorkoutPlans, StaticWorkoutPlan } from '@/types';
import { Dumbbell, Repeat } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export function StaticWorkoutPlanGenerator() {
  const { currentUser } = useUser();
  const [daysPerWeek, setDaysPerWeek] = useState('4');
  const [generatedPlan, setGeneratedPlan] = useState<StaticWorkoutPlan | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!currentUser) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo encontrar el perfil de usuario.",
      });
      return;
    }

    const goal = currentUser.fitnessGoal.replace(' ', '-') as keyof SampleWorkoutPlans;
    const availablePlans = sampleWorkoutPlans[goal]?.[daysPerWeek as keyof typeof sampleWorkoutPlans[typeof goal]];

    if (!availablePlans || availablePlans.length === 0) {
      toast({
        variant: "destructive",
        title: "Sin Planes Disponibles",
        description: `No hay planes de ejemplo para ${currentUser.fitnessGoal} con ${daysPerWeek} días por semana.`,
      });
      setGeneratedPlan(null);
      return;
    }

    let plan = availablePlans[0];
    if (availablePlans.length > 1 && generatedPlan) {
      let newPlan;
      do {
        const randomIndex = Math.floor(Math.random() * availablePlans.length);
        newPlan = availablePlans[randomIndex];
      } while (newPlan.id === generatedPlan.id);
      plan = newPlan;
    } else {
      const randomIndex = Math.floor(Math.random() * availablePlans.length);
      plan = availablePlans[randomIndex];
    }
    
    setGeneratedPlan(plan);
    setIsOpen(false);
  };
  
  const handleNewPlanRequest = () => {
    handleGenerate();
  }
  
  const getAvailablePlansCount = () => {
     if (!currentUser) return 0;
     const goal = currentUser.fitnessGoal.replace(' ', '-') as keyof SampleWorkoutPlans;
     const availablePlans = sampleWorkoutPlans[goal]?.[daysPerWeek as keyof typeof sampleWorkoutPlans[typeof goal]];
     return availablePlans?.length || 0;
  }

  return (
    <div className="w-full max-w-4xl space-y-6">
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">
            <Dumbbell className="mr-2 h-4 w-4" />
            Crear Plan de Entrenamiento
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="font-headline">Generar Plan de Entrenamiento</DialogTitle>
            <DialogDescription>
              Selecciona cuántos días a la semana quieres entrenar. Usaremos tu meta de <strong>{currentUser?.fitnessGoal}</strong> para generar un plan de ejemplo.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="daysPerWeek" className="text-right">
                Días/Semana
              </Label>
              <Select
                value={daysPerWeek}
                onValueChange={setDaysPerWeek}
              >
                <SelectTrigger id="daysPerWeek" className="col-span-3">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">3 días</SelectItem>
                  <SelectItem value="4">4 días</SelectItem>
                  <SelectItem value="5">5 días</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleGenerate}>
              Generar Plan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {generatedPlan && (
        <Card className="mt-6 col-span-full w-full">
            <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div>
                        <CardTitle className="font-headline text-2xl">Plan de Entrenamiento Sugerido</CardTitle>
                        <CardDescription>
                            Este es un plan de ejemplo para tu meta de {currentUser?.fitnessGoal}.
                        </CardDescription>
                    </div>
                    <Button variant="outline" size="sm" onClick={handleNewPlanRequest} disabled={getAvailablePlansCount() <= 1}>
                        <Repeat className="mr-2 h-4 w-4" />
                        Sugerir Otro
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full" defaultValue="Día 1">
                {Object.entries(generatedPlan.week).map(([day, workout]) => (
                    <AccordionItem value={day} key={day}>
                    <AccordionTrigger className="font-headline text-lg capitalize">
                        {day.replace('-', ' ')}: {workout.name}
                    </AccordionTrigger>
                    <AccordionContent>
                       {workout.exercises.length > 0 ? (
                          <ul className="prose prose-stone dark:prose-invert max-w-none space-y-2 pl-4">
                            {workout.exercises.map((exercise, index) => (
                                <li key={index}>
                                    <strong>{exercise.name}:</strong> {exercise.sets}
                                </li>
                            ))}
                          </ul>
                       ) : (
                          <p className="text-muted-foreground pl-4">Día de descanso.</p>
                       )}
                    </AccordionContent>
                    </AccordionItem>
                ))}
                </Accordion>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
