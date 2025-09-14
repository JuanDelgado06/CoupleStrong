
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Repeat } from 'lucide-react';
import { format, addDays, getDay } from 'date-fns';
import { es } from 'date-fns/locale';
import { useUser } from '@/context/user-context';
import { StaticWorkoutPlanGenerator } from '@/components/workouts/static-workout-plan-generator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { sampleWorkoutPlans } from '@/lib/data';
import type { SampleWorkoutPlans, UserProfile, Workout, WorkoutDay } from '@/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface UpcomingWorkout extends Workout {
  details: WorkoutDay | null;
}

export default function WorkoutsPage() {
  const { currentUser, partnerUser, updateUser } = useUser();
  
  if (!currentUser || !partnerUser) {
    return <div>Cargando perfil...</div>;
  }
  
  // Finds the very next workout for a user, starting from today.
  const findNextWorkout = (user: UserProfile): UpcomingWorkout | null => {
    if (!user.currentWorkoutPlan) return null;

    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = addDays(today, i);
      const dayIndex = getDay(date) === 0 ? 6 : getDay(date) - 1; // Monday = 0, ... Sunday = 6
      
      const planDays = Object.keys(user.currentWorkoutPlan.week);
      const planKey = planDays[dayIndex];
      
      if (planKey) {
        const workoutInfo = user.currentWorkoutPlan.week[planKey];
        if (workoutInfo && workoutInfo.exercises.length > 0) {
          return {
            id: `${user.id}-${format(date, 'yyyy-MM-dd')}`,
            userId: user.id,
            date: date.toISOString(),
            activity: workoutInfo.name,
            completed: false,
            details: workoutInfo,
          };
        }
      }
    }
    return null; // No workout found in the next 7 days
  };

  const nextCurrentUserWorkout = findNextWorkout(currentUser);
  const nextPartnerUserWorkout = findNextWorkout(partnerUser);
  const upcomingWorkouts = [nextCurrentUserWorkout, nextPartnerUserWorkout].filter(Boolean) as UpcomingWorkout[];
  
  const getAvailablePlansCount = () => {
    if (!currentUser || !currentUser.currentWorkoutPlan) return 0;
     const goal = currentUser.fitnessGoal.replace(' ', '-') as keyof SampleWorkoutPlans;
     const daysPerWeek = currentUser.currentWorkoutPlan.week ? Object.keys(currentUser.currentWorkoutPlan.week).filter(d => currentUser.currentWorkoutPlan?.week[d].exercises.length > 0).length : 0;
     const daysKey = Object.keys(currentUser.currentWorkoutPlan.week).length === 5 ? '5' : (daysPerWeek >= 4 ? '4' : '3');
     const availablePlans = sampleWorkoutPlans[goal]?.[daysKey as keyof typeof sampleWorkoutPlans[typeof goal]];
     return availablePlans?.length || 0;
  }

  const handleNewPlanRequest = () => {
    if (!currentUser || !currentUser.currentWorkoutPlan) return;
    
    const goal = currentUser.fitnessGoal.replace(' ', '-') as keyof SampleWorkoutPlans;
    const daysPerWeek = Object.keys(currentUser.currentWorkoutPlan.week).filter(d => currentUser.currentWorkoutPlan?.week[d].exercises.length > 0).length;
    const daysKey = Object.keys(currentUser.currentWorkoutPlan.week).length === 5 ? '5' : (daysPerWeek >= 4 ? '4' : '3');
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
          <CardTitle>Próximos Entrenamientos</CardTitle>
          <CardDescription>La siguiente sesión programada para cada uno.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
           <Accordion type="single" collapsible className="w-full grid gap-3 sm:grid-cols-2">
            {upcomingWorkouts.length > 0 ? (
              upcomingWorkouts.map(workout => {
                const user = workout.userId === currentUser.id ? currentUser : partnerUser;
                return (
                  <AccordionItem value={workout.id} key={workout.id} className="border rounded-lg px-4">
                    <AccordionTrigger className="py-4 hover:no-underline">
                        <div className="flex items-start gap-4 text-left">
                           <Avatar className="h-10 w-10 border-2 border-primary mt-1">
                            <AvatarImage src={user.avatarUrl ?? undefined} alt={user.name} />
                            <AvatarFallback>{user.name[0]}</AvatarFallback>
                           </Avatar>
                           <div>
                            <p className="font-semibold">{workout.activity}</p>
                            <p className="text-sm text-muted-foreground">{user.name}</p>
                            <p className="text-sm text-muted-foreground capitalize">{format(new Date(workout.date), 'eeee, d MMM', { locale: es })}</p>
                           </div>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent>
                       {workout.details && workout.details.exercises.length > 0 ? (
                          <ul className="prose prose-stone dark:prose-invert max-w-none space-y-2 pl-4 pb-4">
                            {workout.details.exercises.map((exercise, index) => (
                                <li key={index}>
                                    <strong>{exercise.name}:</strong> {exercise.sets}
                                </li>
                            ))}
                          </ul>
                       ) : (
                          <p className="text-muted-foreground pl-4 pb-4">No hay ejercicios detallados para este día.</p>
                       )}
                    </AccordionContent>
                  </AccordionItem>
                )
              })
            ) : (
              <p className="text-muted-foreground col-span-full p-4">No hay entrenamientos programados para los próximos 7 días.</p>
            )}
           </Accordion>
           <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-2 pt-2">
             {!nextCurrentUserWorkout && <p className="text-muted-foreground text-sm p-4 border rounded-lg">No se encontró próximo entrenamiento para {currentUser.name}.</p>}
             {!nextPartnerUserWorkout && <p className="text-muted-foreground text-sm p-4 border rounded-lg">No se encontró próximo entrenamiento para {partnerUser.name}.</p>}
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
                        {day.replace(/Día \d/, `Día ${day.split(' ')[1]}`)}: {workout.name}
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

      <div className="flex flex-col items-center">
        <StaticWorkoutPlanGenerator />
      </div>

    </div>
  );
}
