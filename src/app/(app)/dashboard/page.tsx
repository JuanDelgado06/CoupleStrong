'use client';

import { SummaryCard } from '@/components/dashboard/summary-card';
import { workouts } from '@/lib/data';
import { format } from 'date-fns';
import { useUser } from '@/context/user-context';

export default function DashboardPage() {
    const { currentUser, partnerUser } = useUser();
    
    if (!currentUser || !partnerUser) {
        return <div>Cargando perfiles...</div>
    }

    const today = new Date();
    const todayWorkouts = workouts.filter(w => format(w.date, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd'));

    const userWorkout = todayWorkouts.find(w => w.userId === currentUser.id);
    const partnerWorkout = todayWorkouts.find(w => w.userId === partnerUser.id);

    return (
        <div className="flex flex-col gap-8">
            <div className="space-y-1">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                    ¡Bienvenido/a de Nuevo, {currentUser.name}!
                </h1>
                <p className="text-muted-foreground">
                    Aquí está tu viaje de fitness de un vistazo. ¡Hagamos que hoy cuente!
                </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
                <SummaryCard user={currentUser} workout={userWorkout} />
                <SummaryCard user={partnerUser} workout={partnerWorkout} />
            </div>
        </div>
    );
}
