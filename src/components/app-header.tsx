'use client';
import {
  Bell,
  HeartHandshake,
  User,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';
import { users, notifications } from '@/lib/data';
import { Badge } from './ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import { useUser } from '@/context/user-context';

const getTitleFromPathname = (pathname: string) => {
  if (pathname === '/dashboard') return 'Panel';
  if (pathname.startsWith('/workouts')) return 'Entrenamientos';
  if (pathname.startsWith('/nutrition')) return 'Nutrición';
  if (pathname.startsWith('/progress')) return 'Progreso';
  if (pathname.startsWith('/calendar')) return 'Calendario';
  if (pathname.startsWith('/settings')) return 'Ajustes';
  return 'CoupleStrong';
};

export function AppHeader() {
  const pathname = usePathname();
  const title = getTitleFromPathname(pathname);
  const { currentUser, partnerUser, switchUser } = useUser();
  const unreadNotifications = notifications.filter(n => !n.read).length;

  if (!currentUser || !partnerUser) {
    return (
        <header className="flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6 sticky top-0 z-30">
            <div className="md:hidden">
                <SidebarTrigger />
            </div>
            <h1 className="text-xl md:text-2xl font-semibold">{title}</h1>
        </header>
    )
  }

  return (
    <header className="flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6 sticky top-0 z-30">
        <div className="md:hidden">
            <SidebarTrigger />
        </div>
      <h1 className="text-xl md:text-2xl font-semibold">{title}</h1>
      <div className="ml-auto flex items-center gap-4">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full relative">
              <Bell className="h-5 w-5" />
              {unreadNotifications > 0 && (
                <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 justify-center p-0">{unreadNotifications}</Badge>
              )}
              <span className="sr-only">Alternar notificaciones</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <div className="grid gap-2">
                <div className="mb-2 font-headline text-lg">Notificaciones</div>
                {notifications.map((notification) => {
                    const user = users.find(u => u.id === notification.userId);
                    return (
                        <div key={notification.id} className="grid grid-cols-[25px_1fr] items-start pb-4 last:pb-0">
                            <span className="flex h-2 w-2 translate-y-1 rounded-full bg-accent" />
                            <div className="grid gap-1">
                                <p className="text-sm font-medium leading-none">{notification.message}</p>
                                <p className="text-sm text-muted-foreground">{formatDistanceToNow(notification.date, { addSuffix: true, locale: es })}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
          </PopoverContent>
        </Popover>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage src={currentUser.avatarUrl ?? undefined} alt={currentUser.name} />
                <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Cambiar Perfil</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => switchUser(currentUser.id)}>
              <User className="mr-2 h-4 w-4" />
              <span>Mi Perfil ({currentUser.name})</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => switchUser(partnerUser.id)}>
              <HeartHandshake className="mr-2 h-4 w-4" />
              <span>Perfil de {partnerUser.name}</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Cerrar Sesión</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
