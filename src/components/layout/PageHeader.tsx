'use client';

import Link from 'next/link';
import { ShoppingCart, UtensilsCrossed } from 'lucide-react';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { CartSheet } from '@/components/cart/CartSheet';
import { ModeToggle } from './ModeToggle';

export function PageHeader({ title }: { title: string }) {
  const { cartCount } = useCart();

  return (
    <header className="bg-card shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <UtensilsCrossed className="h-6 w-6 text-primary" />
          <span className="text-xl font-headline font-bold">{title}</span>
        </Link>
        <div className="flex items-center gap-2">
          <nav className="hidden md:flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/menu">Menu</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/orders">Orders</Link>
            </Button>
          </nav>
          <CartSheet>
            <Button variant="outline" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Button>
          </CartSheet>
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
