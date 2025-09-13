
'use client';

import { AppHeader } from '@/components/app-header';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import dynamic from 'next/dynamic';
import { AppSidebarSkeleton } from '@/components/app-sidebar-skeleton';
import { UserProvider } from '@/context/user-context';

const AppSidebar = dynamic(
  () => import('@/components/app-sidebar').then(mod => mod.AppSidebar),
  {
    ssr: false,
    loading: () => <AppSidebarSkeleton />,
  }
);


export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <UserProvider>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <AppHeader />
          <main className="flex-1 p-4 md:p-8">{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </UserProvider>
  );
}
