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
} from 'lucide-react';
import { Button } from './ui/button';
import { users } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/workouts', label: 'Workouts', icon: Dumbbell },
  { href: '/nutrition', label: 'Nutrition', icon: UtensilsCrossed },
  { href: '/progress', label: 'Progress', icon: AreaChart },
  { href: '/calendar', label: 'Calendar', icon: CalendarDays },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-primary" />
            <h2 className="text-2xl font-headline font-bold text-sidebar-foreground group-data-[collapsible=icon]:hidden">
                CoupleStrong
            </h2>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <Link href={item.href} passHref legacyBehavior>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 flex-col gap-4">
        <div className="flex items-center gap-3 w-full group-data-[collapsible=icon]:justify-center">
            <Avatar className="h-10 w-10">
                <AvatarImage src={users[1].avatarUrl} alt={users[1].name} />
                <AvatarFallback>{users[1].name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                <span className="font-semibold text-sidebar-foreground">{users[1].name}</span>
                <span className="text-xs text-muted-foreground">Partner</span>
            </div>
        </div>

        <div className="flex flex-col gap-1 w-full">
            <Button variant="ghost" className="w-full justify-start text-sidebar-foreground group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:w-auto group-data-[collapsible=icon]:h-10">
                <Settings className="mr-2 h-4 w-4 group-data-[collapsible=icon]:mr-0"/>
                <span className="group-data-[collapsible=icon]:hidden">Settings</span>
            </Button>
             <Button variant="ghost" className="w-full justify-start text-sidebar-foreground group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:w-auto group-data-[collapsible=icon]:h-10">
                <LogOut className="mr-2 h-4 w-4 group-data-[collapsible=icon]:mr-0"/>
                <span className="group-data-[collapsible=icon]:hidden">Logout</span>
            </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
