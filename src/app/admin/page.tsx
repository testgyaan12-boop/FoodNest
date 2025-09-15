'use client';

import Link from 'next/link';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  ShoppingBasket,
  PieChart,
  BookOpen,
  Tags,
  Users,
} from 'lucide-react';

const dashboardItems = [
  {
    href: '/admin/orders',
    title: 'Orders',
    description: 'View and manage all incoming orders.',
    icon: ShoppingBasket,
  },
  {
    href: '/admin/billing',
    title: 'Billing & Analytics',
    description: 'Track revenue and sales performance.',
    icon: PieChart,
  },
  {
    href: '/admin/menu',
    title: 'Menu Management',
    description: 'Add, edit, or delete menu items.',
    icon: BookOpen,
  },
  {
    href: '/admin/categories',
    title: 'Category Management',
    description: 'Organize your menu into categories.',
    icon: Tags,
  },
  {
    href: '/admin/staff',
    title: 'Staff Management',
    description: 'Manage your team members.',
    icon: Users,
  },
];

export default function AdminDashboardPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="grid gap-4">
        <h1 className="font-headline text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Select a section below to manage your restaurant.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dashboardItems.map((item, index) => (
            <Link
              href={item.href}
              key={item.href}
              className="group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Card className="h-full transform-gpu transition-all duration-300 hover:shadow-xl hover:-translate-y-1 animate-fade-in-up">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="bg-primary/10 text-primary rounded-lg p-3">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-headline group-hover:text-primary transition-colors">
                      {item.title}
                    </CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </div>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}