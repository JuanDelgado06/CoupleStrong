import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { UserProfile, Workout } from '@/types';
import { CheckCircle2, Circle, MoreHorizontal } from 'lucide-react';

type SummaryCardProps = {
  user: UserProfile;
  workout: Workout | undefined;
};

export function SummaryCard({ user, workout }: SummaryCardProps) {
  return (
    <Card className="border-2">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 border-2 border-primary">
            <AvatarImage src={user.avatarUrl} alt={user.name} />
            <AvatarFallback>{user.name[0]}</AvatarFallback>
          </Avatar>
          <CardTitle className="text-2xl">El día de {user.name}</CardTitle>
        </div>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="flex items-center justify-between rounded-lg border bg-card p-4">
          <div>
            <p className="text-sm text-muted-foreground">Entrenamiento de Hoy</p>
            <p className="text-lg font-semibold">
              {workout ? workout.activity : 'Día de Descanso'}
            </p>
          </div>
          {workout && (
            <div className="flex items-center gap-2">
              {workout.completed ? (
                <>
                  <CheckCircle2 className="h-6 w-6 text-green-500" />
                  <span className="text-green-500 font-semibold">Hecho</span>
                </>
              ) : (
                <>
                   <Circle className="h-6 w-6 text-muted-foreground" />
                   <span className="text-muted-foreground">Pendiente</span>
                </>
              )}
            </div>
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
            <div className="flex items-center gap-4">
                <div className="text-center">
                    <p className="font-bold text-lg">1800</p>
                    <p className="text-xs text-muted-foreground">Calorías</p>
                </div>
                <div className="text-center">
                    <p className="font-bold text-lg">150g</p>
                    <p className="text-xs text-muted-foreground">Proteína</p>
                </div>
                <div className="text-center">
                    <p className="font-bold text-lg">180g</p>
                    <p className="text-xs text-muted-foreground">Carbs</p>
                </div>
                 <div className="text-center">
                    <p className="font-bold text-lg">60g</p>
                    <p className="text-xs text-muted-foreground">Grasa</p>
                </div>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
