'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { UserProfile, Workout } from '@/types';
import { CheckCircle2, Circle, MoreHorizontal } from 'lucide-react';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';

type SummaryCardProps = {
  user: UserProfile;
  workout: Workout | undefined;
};

export function SummaryCard({ user, workout }: SummaryCardProps) {
  const macros = user.macros || { calories: 0, protein: 0, carbs: 0, fat: 0 };
  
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
            <Badge variant={workout.completed ? 'default' : 'secondary'}>
              {workout.completed ? (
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
            </Badge>
          )}
        </div>
        <div className="grid gap-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Meta Semanal</span>
            <span>2/4 Entrenamientos</span>
          </div>
          <Progress value={50} aria-label="Progreso de entrenamiento semanal" />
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
