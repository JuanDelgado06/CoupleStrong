import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { WorkoutPlanGenerator } from '@/components/workouts/workout-plan-generator';
import { users, workouts } from '@/lib/data';
import { Dumbbell } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export default function WorkoutsPage() {
  const upcomingWorkouts = workouts.filter(w => w.date >= new Date() && !w.completed);
  
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Planes de Entrenamiento</h1>
            <p className="text-muted-foreground">
              Tus planes de fitness personalizados. Genera uno nuevo o ve tu horario actual.
            </p>
        </div>
        <WorkoutPlanGenerator />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Plan de la Semana Actual</CardTitle>
          <CardDescription>Aquí están los entrenamientos programados para esta semana.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {users.map(user => (
            <div key={user.id}>
              <h3 className="font-headline text-xl mb-2">Horario de {user.name}</h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {upcomingWorkouts.filter(w => w.userId === user.id).length > 0 ? (
                  upcomingWorkouts.filter(w => w.userId === user.id).map(workout => (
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
                  <p className="text-muted-foreground col-span-full">No hay próximos entrenamientos programados para {user.name}.</p>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
