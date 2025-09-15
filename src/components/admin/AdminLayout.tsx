'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { AdminSidebar } from './AdminSidebar';
import { UtensilsCrossed } from 'lucide-react';
import { Button } from '../ui/button';
import Link from 'next/link';
import { useSidebar } from '../ui/sidebar';

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isLoggedIn } = useAuth();
  const router = useRouter();
  const { toggleSidebar } = useSidebar();


  useEffect(() => {
    if (!isLoggedIn) {
      router.replace('/login');
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn) {
    // You can show a loader here while redirecting
    return (
      <div className="flex items-center justify-center h-screen">
        <p>Redirecting to login...</p>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <AdminSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 md:hidden">
            <Button size="icon" variant="outline" onClick={() => toggleSidebar()}>
                <UtensilsCrossed className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
            </Button>
        </header>
        {children}
        </SidebarInset>
    </SidebarProvider>
  );
}
