'use client';

import { SummaryCard } from '@/components/dashboard/summary-card';
import { addDays, format, getDay, isSameDay, startOfWeek } from 'date-fns';
import { es } from 'date-fns/locale';
import { useUser } from '@/context/user-context';
import type { Workout } from '@/types';

export default function DashboardPage() {
    const { currentUser, partnerUser } = useUser();
    
    if (!currentUser || !partnerUser) {
        return <div>Cargando perfiles...</div>
    }

    const today = new Date();
    
    const generateTodayWorkout = (user: typeof currentUser): Workout | undefined => {
        if (!user || !user.currentWorkoutPlan) return undefined;
        
        // getDay: Domingo es 0, Lunes es 1...
        // startOfWeek: por defecto empieza en Domingo
        // Usamos { weekStartsOn: 1 } para que la semana empiece en Lunes
        const weekStartsOn = 1; 
        const startOfCurrentWeek = startOfWeek(today, { weekStartsOn });
        const dayIndex = getDay(today) === 0 ? 6 : getDay(today) - 1; // Lunes = 0, ..., Domingo = 6
        
        const planDays = Object.keys(user.currentWorkoutPlan.week);
        const todayPlanKey = planDays[dayIndex];
        
        if (!todayPlanKey) return undefined;

        const todayWorkoutInfo = user.currentWorkoutPlan.week[todayPlanKey];
        if (!todayWorkoutInfo || todayWorkoutInfo.exercises.length === 0) return undefined;

        return {
            id: `${user.id}-${format(today, 'yyyy-MM-dd')}`,
            userId: user.id,
            date: today.toISOString(),
            activity: todayWorkoutInfo.name,
            completed: false, // Por defecto, no está completado
        };
    };

    const userWorkout = generateTodayWorkout(currentUser);
    const partnerWorkout = generateTodayWorkout(partnerUser);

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
