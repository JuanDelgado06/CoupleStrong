
'use client';

import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { getDay, format } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { es } from 'date-fns/locale';
import { useUser } from '@/context/user-context';
import type { Workout, UserProfile } from '@/types';

// Map day index from getDay() (Monday=1, ..., Sunday=0) to workout plan keys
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
    const workoutDays = Object.keys(user.currentWorkoutPlan.week).filter(
        (dayKey) => user.currentWorkoutPlan?.week[dayKey]?.exercises.length > 0
    );
    
    // Find the current day's key in the user's plan
    // This is more robust than relying on array index
    const planDayKey = Object.keys(user.currentWorkoutPlan.week).find(key => {
        // Example: if plan has 3 workout days, 'Día 1', 'Día 3', 'Día 5'
        // And today is Monday (dayIndex 1), we need to check if the user trains on their 'Día 1'
        // This logic assumes a simple mapping which might not be perfect,
        // but is better than index-based. A more robust solution would require
        // associating calendar days with workout days in the user profile.
        
        // This simplified logic finds the N-th training day of the week.
        const dayIndexInPlan = Object.keys(user.currentWorkoutPlan.week).indexOf(key);
        const dayOfWeekIndex = (getDay(date) + 6) % 7; // Monday = 0, Sunday = 6
        
        // Let's stick to a simpler, more direct mapping.
        // We find the 'Día X' that corresponds to the day of the week.
        const planKeyForToday = Object.keys(user.currentWorkoutPlan.week)[dayOfWeekIndex];
        return key === planKeyForToday;
    });

    const workoutInfo = planDayKey ? user.currentWorkoutPlan.week[planDayKey] : undefined;

    if (workoutInfo && workoutInfo.exercises.length > 0) {
      generatedWorkouts.push({
        id: `${user.id}-${format(date, 'yyyy-MM-dd')}`,
        userId: user.id,
        date: date.toISOString(),
        activity: workoutInfo.name,
        completed: false, // Default to not completed
      });
    }
  });

  return generatedWorkouts;
};


export default function CalendarPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const { currentUser, partnerUser } = useUser();

  if (!currentUser || !partnerUser) {
    return <div>Cargando calendario...</div>
  }
  
  const allUsers = [currentUser, partnerUser];

  const selectedDayWorkouts = date
    ? generateWorkoutsForDate(date, allUsers)
    : [];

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
                  
                  const user1Workout = dayWorkouts.some(w => w.userId === currentUser.id);
                  const user2Workout = dayWorkouts.some(w => w.userId === partnerUser.id);

                  return (
                    <div className="relative h-full w-full">
                      {date.getDate()}
                      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-1">
                        {user1Workout && <div className="h-1.5 w-1.5 rounded-full bg-primary" />}
                        {user2Workout && <div className="h-1.5 w-1.5 rounded-full bg-accent" />}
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
                    <Badge
                      variant={workout.completed ? 'default' : 'secondary'}
                      className={cn(workout.completed && 'bg-green-500 text-white')}
                    >
                      {workout.completed ? 'Completado' : 'Pendiente'}
                    </Badge>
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

