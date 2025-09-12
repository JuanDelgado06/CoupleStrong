import { ProgressChart } from '@/components/progress/progress-chart';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { users, progressData } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function ProgressPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Nuestro Progreso</h1>
        <p className="text-muted-foreground">
          Visualizando nuestro viaje, un paso a la vez.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {users.map((user) => (
          <Card key={user.id}>
            <CardHeader className="flex flex-row items-center gap-3 space-y-0">
               <Avatar className="h-10 w-10 border-2 border-primary">
                  <AvatarImage src={user.avatarUrl} alt={user.name} />
                  <AvatarFallback>{user.name[0]}</AvatarFallback>
                </Avatar>
              <CardTitle className="text-2xl">Progreso de {user.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <ProgressChart user={user} data={progressData[user.id]} />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
