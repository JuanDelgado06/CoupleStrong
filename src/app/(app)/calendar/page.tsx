
'use client';

import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { getDay, format } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { es } from 'date-fns/locale';
import { useUser } from '@/context/user-context';
import type { Workout, UserProfile } from '@/types';
import { Button } from '@/components/ui/button';

// Map day index from getDay() (Sunday=0, Monday=1, ..., Saturday=6) to workout plan keys
const dayMapping: { [key: number]: string } = {
  1: 'Día 1', // Lunes
  2: 'Día 2', // Martes
  3: 'Día 3', // Miércoles
  4: 'Día 4', // Jueves
  5: 'Día 5', // Viernes
  6: 'Día 6', // Sábado
  0: 'Día 7', // Domingo
};


const generateWorkoutsForDate = (date: Date, users: (UserProfile | null)[]): Workout[] => {
  const generatedWorkouts: Workout[] = [];
  
  const dayOfWeek = getDay(date); // Sunday is 0, Monday is 1, etc.
  
  users.forEach(user => {
    if (!user || !user.currentWorkoutPlan) return;
    
    // Get the keys of the workout days that have exercises
    const workoutDaysWithContent = Object.keys(user.currentWorkoutPlan.week).filter(
      (dayKey) => user.currentWorkoutPlan?.week[dayKey]?.exercises.length > 0
    );

    // This logic relies on the order of days in the plan.
    // Example: a 4-day plan might be on Mon, Tue, Thu, Fri.
    // getDay() gives us the day of the calendar week. We need to find if *that* calendar day
    // corresponds to a workout day in the user's plan.
    
    // Convert calendar day of week (Sun=0) to an index that matches plan structure (Mon=0, Tue=1...)
    const dayIndexForPlan = (dayOfWeek + 6) % 7; // Monday = 0, ..., Sunday = 6
    
    // Get the keys of the workout plan days
    const planDayKeys = Object.keys(user.currentWorkoutPlan.week);

    if (dayIndexForPlan < planDayKeys.length) {
      const planKeyForToday = planDayKeys[dayIndexForPlan];
      const workoutInfo = user.currentWorkoutPlan.week[planKeyForToday];
      
      if (workoutInfo && workoutInfo.exercises.length > 0) {
        const workoutId = `${user.id}-${format(date, 'yyyy-MM-dd')}`;
        const isCompleted = user.completedWorkouts?.includes(workoutId) || false;

        generatedWorkouts.push({
          id: workoutId,
          userId: user.id,
          date: date.toISOString(),
          activity: workoutInfo.name,
          completed: isCompleted,
        });
      }
    }
  });

  return generatedWorkouts;
};


export default function CalendarPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const { currentUser, partnerUser, updateUser } = useUser();

  if (!currentUser || !partnerUser) {
    return <div>Cargando calendario...</div>
  }
  
  const allUsers = [currentUser, partnerUser];

  const selectedDayWorkouts = date
    ? generateWorkoutsForDate(date, allUsers)
    : [];

  const toggleWorkoutCompletion = (workoutId: string, userId: string) => {
    const user = allUsers.find(u => u?.id === userId);
    if (!user) return;

    const completed = user.completedWorkouts || [];
    const isCompleted = completed.includes(workoutId);
    
    const newCompletedWorkouts = isCompleted
      ? completed.filter(id => id !== workoutId)
      : [...completed, workoutId];

    updateUser(user.id, { completedWorkouts: newCompletedWorkouts });
  };

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-2">
        <Card>
          <CardContent className="p-2 md:p-6">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md"
              locale={es}
              components={{
                DayContent: ({ date }) => {
                  const dayWorkouts = generateWorkoutsForDate(date, allUsers);
                  if (dayWorkouts.length === 0)
                    return <div className="relative h-full w-full">{date.getDate()}</div>;
                  
                  const user1Workout = dayWorkouts.find(w => w.userId === currentUser.id);
                  const user2Workout = dayWorkouts.find(w => w.userId === partnerUser.id);

                  return (
                    <div className="relative h-full w-full">
                      {date.getDate()}
                      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-1">
                        {user1Workout && <div className={cn("h-1.5 w-1.5 rounded-full", user1Workout.completed ? "bg-green-500" : "bg-primary")} />}
                        {user2Workout && <div className={cn("h-1.5 w-1.5 rounded-full", user2Workout.completed ? "bg-green-500" : "bg-accent")} />}
                      </div>
                    </div>
                  );
                },
              }}
            />
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>
              {date ? `Horario para ${date.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })}` : 'Seleccione una fecha'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedDayWorkouts.length > 0 ? (
              selectedDayWorkouts.map((workout) => {
                const user = allUsers.find((u) => u?.id === workout.userId);
                return (
                  <div
                    key={workout.id}
                    className="flex items-center justify-between p-3 rounded-lg border"
                  >
                    <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={user?.avatarUrl ?? undefined} alt={user?.name} />
                            <AvatarFallback>{user?.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold">{workout.activity}</p>
                            <p className="text-sm text-muted-foreground">{user?.name}</p>
                        </div>
                    </div>
                    <Button
                      variant={workout.completed ? 'default' : 'secondary'}
                      size="sm"
                      onClick={() => toggleWorkoutCompletion(workout.id, workout.userId)}
                      className={cn(workout.completed && 'bg-green-500 text-white hover:bg-green-600')}
                    >
                      {workout.completed ? 'Completado' : 'Pendiente'}
                    </Button>
                  </div>
                );
              })
            ) : (
              <p className="text-muted-foreground">No hay entrenamientos programados para este día.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
