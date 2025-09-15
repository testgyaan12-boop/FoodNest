import Link from 'next/link';
import { Home, UtensilsCrossed, UserCog, ShoppingBag } from 'lucide-react';

export function PageFooter() {
    return (
      <>
        {/* Placeholder to prevent content from being obscured by the fixed footer */}
        <div className="h-20 md:hidden" />
        <footer className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t md:hidden">
            <div className="container mx-auto px-4 h-20">
                <nav className="flex justify-around items-center h-full">
                    <Link href="/" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary">
                        <Home className="h-6 w-6" />
                        <span className="text-xs font-medium">Home</span>
                    </Link>
                    <Link href="/menu" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary">
                        <UtensilsCrossed className="h-6 w-6" />
                        <span className="text-xs font-medium">Menu</span>
                    </Link>
                     <Link href="/orders" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary">
                        <ShoppingBag className="h-6 w-6" />
                        <span className="text-xs font-medium">Orders</span>
                    </Link>
                    <Link href="/admin" className="flex flex-col items-center gap-1 text-muted-foreground hovertext-primary">
                        <UserCog className="h-6 w-6" />
                        <span className="text-xs font-medium">Admin</span>
                    </Link>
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
    )
}
