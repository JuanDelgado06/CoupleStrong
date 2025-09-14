'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { workouts, exercises } from '@/lib/data';
import { Dumbbell, Target } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useUser } from '@/context/user-context';
import { StaticWorkoutPlanGenerator } from '@/components/workouts/static-workout-plan-generator';

export default function WorkoutsPage() {
  const { currentUser } = useUser();
  const upcomingWorkouts = workouts.filter(w => w.date >= new Date() && !w.completed);
  const exerciseGroups = [...new Set(exercises.map(e => e.group))];

  if (!currentUser) {
    return <div>Cargando perfil...</div>;
  }

  const userUpcomingWorkouts = upcomingWorkouts.filter(w => w.userId === currentUser.id);
  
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
