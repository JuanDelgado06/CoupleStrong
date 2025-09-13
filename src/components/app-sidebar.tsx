'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarContent,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Dumbbell,
  UtensilsCrossed,
  AreaChart,
  CalendarDays,
  Heart,
  Settings,
  LogOut,
  User,
} from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useUser } from '@/context/user-context';

const menuItems = [
  { href: '/dashboard', label: 'Panel', icon: LayoutDashboard },
  { href: '/workouts', label: 'Entrenamientos', icon: Dumbbell },
  { href: '/nutrition', label: 'Nutrición', icon: UtensilsCrossed },
  { href: '/progress', label: 'Progreso', icon: AreaChart },
  { href: '/calendar', label: 'Calendario', icon: CalendarDays },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { currentUser, partnerUser } = useUser();

  if (!currentUser || !partnerUser) return null;

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Link href="/dashboard" className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-primary" />
            <h2 className="text-2xl font-headline font-bold text-sidebar-foreground group-data-[collapsible=icon]:hidden">
                CoupleStrong
            </h2>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname.startsWith(item.href)}
                  tooltip={item.label}
                  asChild
                >
                  <div>
                    <item.icon />
                    <span>{item.label}</span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 flex-col gap-4">
        <Link href="/settings" className="w-full">
            <div className="flex items-center gap-3 w-full group-data-[collapsible=icon]:justify-center p-2 rounded-md hover:bg-sidebar-accent transition-colors">
                <Avatar className="h-10 w-10">
                    <AvatarImage src={partnerUser.avatarUrl ?? undefined} alt={partnerUser.name} />
                    <AvatarFallback>{partnerUser.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                    <span className="font-semibold text-sidebar-foreground">{partnerUser.name}</span>
                    <span className="text-xs text-muted-foreground">Tu Pareja</span>
                </div>
            </div>
        </Link>

        <div className="flex flex-col gap-1 w-full">
            <Link href="/settings">
              <Button variant="ghost" className="w-full justify-start text-sidebar-foreground group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:w-auto group-data-[collapsible=icon]:h-10">
                  <User className="mr-2 h-4 w-4 group-data-[collapsible=icon]:mr-0"/>
                  <span className="group-data-[collapsible=icon]:hidden">Mi Perfil</span>
              </Button>
            </Link>
            <Link href="/settings">
              <Button variant="ghost" className="w-full justify-start text-sidebar-foreground group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:w-auto group-data-[collapsible=icon]:h-10">
                  <Settings className="mr-2 h-4 w-4 group-data-[collapsible=icon]:mr-0"/>
                  <span className="group-data-[collapsible=icon]:hidden">Ajustes</span>
              </Button>
            </Link>
             <Button variant="ghost" className="w-full justify-start text-sidebar-foreground group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:w-auto group-data-[collapsible=icon]:h-10">
                <LogOut className="mr-2 h-4 w-4 group-data-[collapsible=icon]:mr-0"/>
                <span className="group-data-[collapsible=icon]:hidden">Cerrar Sesión</span>
            </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
