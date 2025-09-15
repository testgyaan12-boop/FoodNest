'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import {
  LayoutDashboard,
  UtensilsCrossed,
  BookOpen,
  LogOut,
  User,
  ShoppingBasket,
  Tags,
  Users,
  PieChart,
} from 'lucide-react';
import { useSidebar } from '../ui/sidebar';
import { SheetTitle } from '../ui/sheet';

export function AdminSidebar() {
  const { logout } = useAuth();
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();


  const isActive = (path: string) => pathname === path;

  const handleLinkClick = () => {
    setOpenMobile(false);
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <UtensilsCrossed className="w-6 h-6 text-primary" />
          <span className="text-lg font-headline font-semibold">
            Chai Nashta Wala
          </span>
          <div className="grow" />
          <SidebarTrigger />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive('/admin')}
              tooltip={{ children: 'Dashboard' }}
              onClick={handleLinkClick}
            >
              <Link href="/admin">
                <LayoutDashboard />
                <span>Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith('/admin/orders')}
              tooltip={{ children: 'Orders' }}
              onClick={handleLinkClick}
            >
              <Link href="/admin/orders">
                <ShoppingBasket />
                <span>Orders</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith('/admin/billing')}
              tooltip={{ children: 'Billing' }}
              onClick={handleLinkClick}
            >
              <Link href="/admin/billing">
                <PieChart />
                <span>Billing</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith('/admin/menu')}
              tooltip={{ children: 'Menu' }}
              onClick={handleLinkClick}
            >
              <Link href="/admin/menu">
                <BookOpen />
                <span>Menu Management</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith('/admin/categories')}
              tooltip={{ children: 'Categories' }}
              onClick={handleLinkClick}
            >
              <Link href="/admin/categories">
                <Tags />
                <span>Category Management</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith('/admin/staff')}
              tooltip={{ children: 'Staff' }}
              onClick={handleLinkClick}
            >
              <Link href="/admin/staff">
                <Users />
                <span>Staff Management</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarSeparator />
        <div className="p-2 flex flex-col gap-2 group-data-[collapsible=icon]:items-center">
            <div className="flex items-center gap-2">
                <User className="w-5 h-5"/>
                <span className="group-data-[collapsible=icon]:hidden font-semibold">Admin User</span>
            </div>
            <Button
                variant="ghost"
                className="w-full justify-start group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:w-auto p-2"
                onClick={() => {
                  logout();
                  handleLinkClick();
                }}
            >
                <LogOut className="w-5 h-5" />
                <span className="group-data-[collapsible=icon]:hidden ml-2">Logout</span>
            </Button>
            <Button
                variant="outline"
                className="w-full justify-start group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:w-auto p-2"
                asChild
                onClick={handleLinkClick}
            >
                <Link href="/">
                    <LayoutDashboard className="w-5 h-5" />
                    <span className="group-data-[collapsible=icon]:hidden ml-2">View Site</span>
                </Link>
            </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
