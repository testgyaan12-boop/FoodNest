'use client';

import Link from 'next/link';
import {
  Home,
  UtensilsCrossed,
  UserCog,
  ShoppingBag,
  LayoutDashboard,
  BookOpen,
  PieChart,
  MoreHorizontal,
  Tags,
  Users,
  LogOut,
} from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { usePathname } from 'next/navigation';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import { Button } from '../ui/button';

const mainNavItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/menu', icon: UtensilsCrossed, label: 'Menu' },
  { href: '/orders', icon: ShoppingBag, label: 'Orders' },
  { href: '/admin', icon: UserCog, label: 'Admin' },
];

const adminNavItems = [
  { href: '/admin/orders', icon: ShoppingBag, label: 'Orders' },
  { href: '/admin/menu', icon: BookOpen, label: 'Menu' },
];

const moreAdminNavItems = [
  { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/billing', icon: PieChart, label: 'Billing' },
  { href: '/admin/categories', icon: Tags, label: 'Categories' },
  { href: '/admin/staff', icon: Users, label: 'Staff' },
];

function NavLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: React.ElementType;
  label: string;
}) {
  const pathname = usePathname();
  const isActive = pathname === href;
  return (
    <Link
      href={href}
      className={`flex flex-col items-center gap-1 ${
        isActive ? 'text-primary' : 'text-muted-foreground'
      } hover:text-primary`}
    >
      <Icon className="h-6 w-6" />
      <span className="text-xs font-medium">{label}</span>
    </Link>
  );
}

function AdminMoreSheet() {
  const { logout } = useAuth();
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary">
          <MoreHorizontal className="h-6 w-6" />
          <span className="text-xs font-medium">More</span>
        </button>
      </SheetTrigger>
      <SheetContent side="bottom">
        <SheetHeader>
          <SheetTitle>More Admin Sections</SheetTitle>
        </SheetHeader>
        <div className="grid grid-cols-3 gap-4 py-4">
          {moreAdminNavItems.map((item) => (
            <SheetClose key={item.href} asChild>
              <Button
                variant="outline"
                className="h-20 flex-col gap-2"
                asChild
              >
                <Link href={item.href}>
                  <item.icon className="h-6 w-6" />
                  <span>{item.label}</span>
                </Link>
              </Button>
            </SheetClose>
          ))}
           <SheetClose asChild>
              <Button
                variant="destructive"
                className="h-20 flex-col gap-2"
                onClick={() => logout()}
              >
                <LogOut className="h-6 w-6" />
                <span>Logout</span>
              </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function PageFooter() {
  const { isLoggedIn } = useAuth();
  const pathname = usePathname();

  const isAdminPage = pathname.startsWith('/admin');
  const showAdminFooter = isLoggedIn && isAdminPage;

  const publicNavItems = mainNavItems.filter(item => {
    if (item.href === '/admin') {
      return true; // Always show the admin tab
    }
    return true;
  });

  return (
    <>
      {/* Placeholder to prevent content from being obscured by the fixed footer */}
      <div className="h-20 md:hidden" />
      <footer className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t md:hidden">
        <div className="container mx-auto px-4 h-20">
          <nav className="flex justify-around items-center h-full">
            {showAdminFooter ? (
              <>
                <NavLink href="/" icon={Home} label="Home" />
                {adminNavItems.map((item) => (
                  <NavLink key={item.href} {...item} />
                ))}
                <AdminMoreSheet />
              </>
            ) : (
              publicNavItems.map((item) => <NavLink key={item.href} {...item} />)
            )}
          </nav>
        </div>
      </footer>
      <footer className="hidden md:block bg-card border-t">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Chai Nashta Wala. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}
