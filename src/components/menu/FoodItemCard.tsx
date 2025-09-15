'use client';

import Image from 'next/image';
import { FoodItem } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import { Plus, Minus, Trash2, Share2 } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { useToast } from '@/hooks/use-toast';

interface FoodItemCardProps {
  item: FoodItem;
}

export function FoodItemCard({ item }: FoodItemCardProps) {
  const { addToCart, removeFromCart, updateQuantity, getItemQuantity } = useCart();
  const { toast } = useToast();
  const quantity = getItemQuantity(item.id);

  const imagePlaceholders = item.imageIds
    .map((id) => PlaceHolderImages.find((p) => p.id === id))
    .filter(Boolean);

  const handleShare = async () => {
    const shareData = {
      title: `Chai Nashta Wala: ${item.name}`,
      text: `Check out this delicious item: ${item.name} - ${item.description}`,
      url: window.location.origin + '/menu',
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        toast({ title: 'Shared successfully!' });
      } catch (err) {
        // Silently fail if user cancels share
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
      toast({ title: 'Copied to clipboard', description: 'Link to menu has been copied.' });
    }
  };

  return (
    <Card className="flex flex-col overflow-hidden h-full transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
      <CardHeader className="p-0 relative">
        <Carousel className="w-full">
          <CarouselContent>
            {imagePlaceholders.length > 0 ? (
              imagePlaceholders.map((placeholder, index) => (
                <CarouselItem key={index}>
                  <div className="relative aspect-[3/2]">
                    {placeholder && (
                      <Image
                        src={placeholder.imageUrl}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        data-ai-hint={placeholder.imageHint}
                        priority={index === 0}
                      />
                    )}
                  </div>
                </CarouselItem>
              ))
            ) : (
              <CarouselItem>
                <div className="relative aspect-[3/2] bg-muted flex items-center justify-center">
                  <span className="text-muted-foreground">No Image</span>
                </div>
              </CarouselItem>
            )}
          </CarouselContent>
          {imagePlaceholders.length > 1 && (
            <>
              <CarouselPrevious className="left-2" />
              <CarouselNext className="right-2" />
            </>
          )}
        </Carousel>
         <Button variant="ghost" size="icon" className="absolute top-2 right-2 bg-background/70 hover:bg-background" onClick={handleShare}>
            <Share2 className="h-4 w-4 text-foreground"/>
            <span className="sr-only">Share</span>
        </Button>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-xl font-headline mb-2">{item.name}</CardTitle>
        <CardDescription>{item.description}</CardDescription>
      </CardContent>
      <CardFooter className="p-4 flex justify-between items-center">
        <p className="text-lg font-semibold text-primary">
          ₹{item.price.toFixed(2)}
        </p>
        {quantity === 0 ? (
          <Button
            variant="outline"
            size="sm"
            onClick={() => addToCart(item)}
            aria-label={`Add ${item.name} to cart`}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add
          </Button>
        ) : (
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => updateQuantity(item.id, quantity - 1)}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="font-bold text-lg w-6 text-center">{quantity}</span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => updateQuantity(item.id, quantity + 1)}
            >
              <Plus className="h-4 w-4" />
            </Button>
             <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => removeFromCart(item.id)}
                aria-label={`Remove ${item.name} from cart`}
              >
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
