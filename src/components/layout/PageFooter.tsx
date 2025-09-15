import Link from 'next/link';
import { UtensilsCrossed, ExternalLink } from 'lucide-react';

export function PageFooter() {
    return (
        <footer className="bg-card border-t">
            <div className="container mx-auto px-4 py-6">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="flex items-center gap-2">
                        <UtensilsCrossed className="h-6 w-6 text-primary" />
                        <span className="text-xl font-headline font-bold">GourmetHub</span>
                    </div>
                    <nav className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 mt-4 md:mt-0">
                        <Link href="/menu" className="text-sm text-muted-foreground hover:text-primary">
                            Menu
                        </Link>
                        <Link href="/admin" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1">
                            Admin <ExternalLink size={14} />
                        </Link>
                        <Link href="/login" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1">
                            Login <ExternalLink size={14} />
                        </Link>
                    </nav>
                </div>
                <div className="text-center text-sm text-muted-foreground mt-6 pt-6 border-t">
                    © {new Date().getFullYear()} GourmetHub. All rights reserved.
                </div>
            </div>
        </footer>
    )
}
