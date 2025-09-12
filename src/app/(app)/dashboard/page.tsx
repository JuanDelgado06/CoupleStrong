import { SummaryCard } from '@/components/dashboard/summary-card';
import { users, workouts } from '@/lib/data';
import { format } from 'date-fns';

export default function DashboardPage() {
    const today = new Date();
    const todayWorkouts = workouts.filter(w => format(w.date, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd'));

    const user1Workout = todayWorkouts.find(w => w.userId === users[0].id);
    const user2Workout = todayWorkouts.find(w => w.userId === users[1].id);

    return (
        <div className="flex flex-col gap-8">
            <div className="space-y-1">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                    ¡Bienvenidos de Nuevo, Pareja!
                </h1>
                <p className="text-muted-foreground">
                    Aquí está su viaje de fitness conjunto de un vistazo. ¡Hagamos que hoy cuente!
                </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
                <SummaryCard user={users[0]} workout={user1Workout} />
                <SummaryCard user={users[1]} workout={user2Workout} />
            </div>
        </div>
    );
}
