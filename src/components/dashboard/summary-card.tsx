
'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { UserProfile, Workout } from '@/types';
import { CheckCircle2, Circle, MoreHorizontal, Check } from 'lucide-react';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import { useUser } from '@/context/user-context';
import { startOfWeek, eachDayOfInterval, getDay } from 'date-fns';

type SummaryCardProps = {
  user: UserProfile;
  workout: Workout | undefined;
};

export function SummaryCard({ user, workout }: SummaryCardProps) {
  const { updateUser } = useUser();
  const macros = user.macros || { calories: 0, protein: 0, carbs: 0, fat: 0 };
  
  const toggleWorkoutCompletion = (workoutId: string) => {
    const completed = user.completedWorkouts || [];
    const isCompleted = completed.includes(workoutId);
    
    const newCompletedWorkouts = isCompleted
      ? completed.filter(id => id !== workoutId)
      : [...completed, workoutId];

    updateUser(user.id, { completedWorkouts: newCompletedWorkouts });
  };
  
  const isWorkoutCompleted = workout ? (user.completedWorkouts || []).includes(workout.id) : false;

  const weekStartsOn = 1; // Lunes
  const today = new Date();
  const startOfThisWeek = startOfWeek(today, { weekStartsOn });
  const endOfThisWeek = new Date(startOfThisWeek);
  endOfThisWeek.setDate(endOfThisWeek.getDate() + 6);
  
  const weekDays = eachDayOfInterval({ start: startOfThisWeek, end: endOfThisWeek });
  
  const totalWeeklyWorkouts = user.currentWorkoutPlan 
    ? Object.values(user.currentWorkoutPlan.week).filter(day => day.exercises.length > 0).length
    : 0;

  const completedThisWeek = user.completedWorkouts?.filter(id => {
      // El ID del workout es `userId-yyyy-MM-dd`
      const dateStr = id.split('-').slice(1).join('-');
      const workoutDate = new Date(dateStr);
      // Validamos que la fecha sea de esta semana
      return workoutDate >= startOfThisWeek && workoutDate <= endOfThisWeek;
  }).length || 0;

  const weeklyProgress = totalWeeklyWorkouts > 0 ? (completedThisWeek / totalWeeklyWorkouts) * 100 : 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 border-2 border-primary">
            <AvatarImage src={user.avatarUrl ?? undefined} alt={user.name} />
            <AvatarFallback>{user.name[0]}</AvatarFallback>
          </Avatar>
          <CardTitle className="text-xl font-bold">El día de {user.name}</CardTitle>
        </div>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="grid gap-6 pt-4">
        <div className="flex items-center justify-between rounded-lg border bg-card p-4">
          <div>
            <p className="text-sm text-muted-foreground">Entrenamiento de Hoy</p>
            <p className="text-lg font-semibold">
              {workout ? workout.activity : 'Día de Descanso'}
            </p>
          </div>
          {workout && (
            <Button variant={isWorkoutCompleted ? 'default' : 'secondary'} size="sm" onClick={() => toggleWorkoutCompletion(workout.id)}>
              {isWorkoutCompleted ? (
                <>
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Hecho
                </>
              ) : (
                <>
                   <Circle className="h-4 w-4 mr-2" />
                   Pendiente
                </>
              )}
            </Button>
          )}
        </div>
        <div className="grid gap-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Meta Semanal</span>
            <span>{completedThisWeek}/{totalWeeklyWorkouts} Entrenamientos</span>
          </div>
          <Progress value={weeklyProgress} aria-label="Progreso de entrenamiento semanal" />
        </div>
        <div className="grid gap-2">
            <p className="text-sm font-medium text-muted-foreground">Nutrición</p>
            <div className="flex items-baseline justify-between rounded-lg border p-4">
                <div className="text-center">
                    <p className="font-bold text-2xl">{macros.calories}</p>
                    <p className="text-xs text-muted-foreground">Calorías</p>
                </div>
                <div className="text-center">
                    <p className="font-bold text-2xl">{macros.protein}g</p>
                    <p className="text-xs text-muted-foreground">Proteína</p>
                </div>
                <div className="text-center">
                    <p className="font-bold text-2xl">{macros.carbs}g</p>
                    <p className="text-xs text-muted-foreground">Carbs</p>
                </div>
                 <div className="text-center">
                    <p className="font-bold text-2xl">{macros.fat}g</p>
                    <p className="text-xs text-muted-foreground">Grasa</p>
                </div>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
