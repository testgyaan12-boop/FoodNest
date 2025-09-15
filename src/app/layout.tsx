import type { Metadata } from 'next';
import { AppProviders } from '@/components/layout/AppProviders';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';
import { cn } from '@/lib/utils';
import { PageFooter } from '@/components/layout/PageFooter';

export const metadata: Metadata = {
  title: 'Chai Nashta Wala',
  description: 'Chai Nashta Wala | Your daily dose of chai and snacks.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn('min-h-screen bg-background font-body antialiased flex flex-col')}
      >
        <AppProviders>
          <div className="flex-1 pb-20 md:pb-0">
            {children}
          </div>
          <PageFooter />
          <Toaster />
        </AppProviders>
      </body>
    </html>
  );
}
