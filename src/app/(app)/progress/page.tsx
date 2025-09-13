'use client';

import { ProgressChart } from '@/components/progress/progress-chart';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { progressData } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useUser } from '@/context/user-context';

export default function ProgressPage() {
  const { currentUser } = useUser();

  if (!currentUser) {
    return <div>Cargando perfil...</div>;
  }
  
  const userProgress = progressData[currentUser.id as keyof typeof progressData];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Tu Progreso</h1>
        <p className="text-muted-foreground">
          Visualizando tu viaje, un paso a la vez.
        </p>
      </div>

      <div className="grid gap-6">
          <Card key={currentUser.id}>
            <CardHeader className="flex flex-row items-center gap-3 space-y-0">
               <Avatar className="h-10 w-10 border-2 border-primary">
                  <AvatarImage src={currentUser.avatarUrl ?? undefined} alt={currentUser.name} />
                  <AvatarFallback>{currentUser.name[0]}</AvatarFallback>
                </Avatar>
              <CardTitle className="text-2xl">Progreso de {currentUser.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <ProgressChart user={currentUser} data={userProgress} />
            </CardContent>
          </Card>
      </div>
    </div>
  );
}
