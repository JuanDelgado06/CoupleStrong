'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { workouts, exercises } from '@/lib/data';
import { Dumbbell, Repeat, Target } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useUser } from '@/context/user-context';
import { StaticWorkoutPlanGenerator } from '@/components/workouts/static-workout-plan-generator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { sampleWorkoutPlans } from '@/lib/data';
import type { SampleWorkoutPlans } from '@/types';

export default function WorkoutsPage() {
  const { currentUser, updateUser } = useUser();
  const upcomingWorkouts = workouts.filter(w => w.date >= new Date() && !w.completed);
  const exerciseGroups = [...new Set(exercises.map(e => e.group))];

  if (!currentUser) {
    return <div>Cargando perfil...</div>;
  }

  const userUpcomingWorkouts = upcomingWorkouts.filter(w => w.userId === currentUser.id);

  const getAvailablePlansCount = () => {
    if (!currentUser || !currentUser.currentWorkoutPlan) return 0;
     const goal = currentUser.fitnessGoal.replace(' ', '-') as keyof SampleWorkoutPlans;
     const daysPerWeek = currentUser.currentWorkoutPlan.week ? Object.keys(currentUser.currentWorkoutPlan.week).filter(d => currentUser.currentWorkoutPlan?.week[d].exercises.length > 0).length : 0;
     const daysKey = daysPerWeek === 3 ? '3' : daysPerWeek === 4 ? '4' : '5';
     const availablePlans = sampleWorkoutPlans[goal]?.[daysKey as keyof typeof sampleWorkoutPlans[typeof goal]];
     return availablePlans?.length || 0;
  }

  const handleNewPlanRequest = () => {
    if (!currentUser || !currentUser.currentWorkoutPlan) return;
    
    const goal = currentUser.fitnessGoal.replace(' ', '-') as keyof SampleWorkoutPlans;
    const daysPerWeek = Object.keys(currentUser.currentWorkoutPlan.week).filter(d => currentUser.currentWorkoutPlan?.week[d].exercises.length > 0).length;
    const daysKey = daysPerWeek === 3 ? '3' : daysPerWeek === 4 ? '4' : '5';
    const availablePlans = sampleWorkoutPlans[goal]?.[daysKey as keyof typeof sampleWorkoutPlans[typeof goal]];

    if (!availablePlans || availablePlans.length === 0) {
      return;
    }

    let plan = availablePlans[0];
    if (availablePlans.length > 1) {
      let newPlan;
      do {
        const randomIndex = Math.floor(Math.random() * availablePlans.length);
        newPlan = availablePlans[randomIndex];
      } while (newPlan.id === currentUser.currentWorkoutPlan.id);
      plan = newPlan;
    } else {
      const randomIndex = Math.floor(Math.random() * availablePlans.length);
      plan = availablePlans[randomIndex];
    }
    
    updateUser(currentUser.id, { currentWorkoutPlan: plan });
  };
  
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Planes de Entrenamiento</h1>
            <p className="text-muted-foreground">
              Tus planes de fitness personalizados y tu horario actual.
            </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Plan de la Semana Actual de {currentUser.name}</CardTitle>
          <CardDescription>Aquí están los entrenamientos programados para esta semana.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {userUpcomingWorkouts.length > 0 ? (
              userUpcomingWorkouts.map(workout => (
                <div key={workout.id} className="p-4 border rounded-lg flex items-start gap-4">
                  <div className="bg-accent rounded-md p-2 text-accent-foreground mt-1">
                    <Dumbbell className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold">{workout.activity}</p>
                    <p className="text-sm text-muted-foreground">{format(workout.date, 'eeee, MMM d', { locale: es })}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground col-span-full">No hay próximos entrenamientos programados para {currentUser.name}.</p>
            )}
          </div>
        </CardContent>
      </Card>
      
      {currentUser.currentWorkoutPlan && (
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
                {Object.entries(currentUser.currentWorkoutPlan.week).map(([day, workout]) => (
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

      <Card>
        <CardHeader>
          <CardTitle>Biblioteca de Ejercicios</CardTitle>
          <CardDescription>Explora diferentes ejercicios para construir tus rutinas.</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue={exerciseGroups[0]} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
              {exerciseGroups.map(group => (
                <TabsTrigger key={group} value={group}>{group}</TabsTrigger>
              ))}
            </TabsList>
            {exerciseGroups.map(group => (
              <TabsContent key={group} value={group}>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mt-4">
                  {exercises.filter(e => e.group === group).map(exercise => (
                    <div key={exercise.id} className="p-4 border rounded-lg flex items-start gap-4">
                       <div className="bg-muted rounded-md p-2 text-muted-foreground mt-1">
                        <Target className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold">{exercise.name}</p>
                        <p className="text-sm text-muted-foreground">{exercise.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      <div className="flex flex-col items-center">
        <StaticWorkoutPlanGenerator />
      </div>

    </div>
  );
}
