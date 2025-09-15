import Image from 'next/image';
import Link from 'next/link';
import {
  ChefHat,
  Leaf,
  Rocket,
  QrCode,
  UtensilsCrossed,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FoodItemCard } from '@/components/menu/FoodItemCard';
import { getMenuItems } from '@/lib/data';
import { PageHeader } from '@/components/layout/PageHeader';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const popularItems = getMenuItems().slice(0, 4);
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <PageHeader title="GourmetHub" />
        <section className="relative w-full h-[60vh] text-primary-foreground">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center bg-black/50 p-4">
            <h1 className="text-4xl font-headline md:text-6xl font-bold">
              Savor the Flavor
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-2xl">
              Experience the finest dining, from our kitchen to your table.
              Fresh ingredients, culinary expertise.
            </p>
            <Button asChild className="mt-8" size="lg">
              <Link href="/menu">View Full Menu</Link>
            </Button>
          </div>
        </section>

        <section id="features" className="py-12 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-headline font-bold text-center mb-12">
              Why Choose Us?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <ChefHat className="h-12 w-12 text-primary" />
                <h3 className="mt-4 text-xl font-headline font-semibold">
                  Expert Chefs
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Our meals are prepared by world-class chefs with a passion for
                  perfection.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <Leaf className="h-12 w-12 text-primary" />
                <h3 className="mt-4 text-xl font-headline font-semibold">
                  Fresh Ingredients
                </h3>
                <p className="mt-2 text-muted-foreground">
                  We source the freshest, highest-quality ingredients for an
                  unforgettable taste.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <Rocket className="h-12 w-12 text-primary" />
                <h3 className="mt-4 text-xl font-headline font-semibold">
                  Fast Delivery
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Enjoy your favorite meals at home with our quick and reliable
                  delivery service.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="popular" className="py-12 md:py-24 bg-card">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-headline font-bold text-center mb-12">
              Popular Dishes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {popularItems.map((item) => (
                <FoodItemCard key={item.id} item={item} />
              ))}
            </div>
            <div className="text-center mt-12">
              <Button asChild variant="outline">
                <Link href="/menu">Explore Full Menu</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="qr-order" className="py-12 md:py-24">
          <div className="container mx-auto px-4">
            <Card className="overflow-hidden">
              <div className="grid md:grid-cols-2 items-center">
                <div className="p-8 md:p-12">
                  <h2 className="text-3xl font-headline font-bold mb-4">
                    Dine-in? Order with Ease.
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Scan the QR code at your table to browse the menu and place
                    your order directly from your phone. It&apos;s fast, easy,
                    and convenient.
                  </p>
                  <Button asChild>
                    <Link href="/table/1">Try a Demo Table</Link>
                  </Button>
                </div>
                <div className="bg-primary/10 flex items-center justify-center p-8 h-full">
                  <div className="bg-background p-4 rounded-lg shadow-md">
                    <QrCode className="h-32 w-32 text-primary" />
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
