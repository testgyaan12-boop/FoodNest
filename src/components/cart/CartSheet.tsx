'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Separator } from '../ui/separator';
import { Trash2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { FoodItem } from '@/lib/types';

export function CartSheet({ children }: { children: React.ReactNode }) {
  const {
    cartItems,
    cartTotal,
    removeFromCart,
    updateQuantity,
    cartCount,
  } = useCart();
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<FoodItem | null>(null);

  const handleDeleteRequest = (item: FoodItem) => {
    setItemToDelete(item);
    setIsAlertOpen(true);
  };

  const confirmDelete = () => {
    if (itemToDelete) {
      removeFromCart(itemToDelete.id);
    }
    setIsAlertOpen(false);
    setItemToDelete(null);
  };

  return (
    <>
      <Sheet>
        <SheetTrigger asChild>{children}</SheetTrigger>
        <SheetContent className="flex flex-col">
          <SheetHeader>
            <SheetTitle>Your Cart ({cartCount})</SheetTitle>
          </SheetHeader>
          {cartItems.length > 0 ? (
            <>
              <ScrollArea className="flex-grow pr-4 -mr-6">
                <div className="flex flex-col gap-4 py-4">
                  {cartItems.map(({ item, quantity }) => {
                    const placeholder = PlaceHolderImages.find(
                      (p) => p.id === item.imageIds[0]
                    );
                    return (
                      <div key={item.id} className="flex items-center gap-4">
                        <div className="relative h-16 w-16 rounded-md overflow-hidden">
                          {placeholder && (
                            <Image
                              src={placeholder.imageUrl}
                              alt={item.name}
                              fill
                              className="object-cover"
                              data-ai-hint={placeholder.imageHint}
                            />
                          )}
                        </div>
                        <div className="flex-grow">
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-sm text-muted-foreground">
                            ₹{item.price.toFixed(2)}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <Input
                              type="number"
                              min="1"
                              value={quantity}
                              onChange={(e) =>
                                updateQuantity(item.id, parseInt(e.target.value))
                              }
                              className="h-8 w-16"
                              aria-label={`Quantity for ${item.name}`}
                            />
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteRequest(item)}
                              aria-label={`Remove ${item.name} from cart`}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </div>
                        <p className="font-semibold">
                          ₹{(item.price * quantity).toFixed(2)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
              <SheetFooter className="mt-auto">
                <div className="w-full space-y-4">
                  <Separator />
                  <div className="flex justify-between items-center font-bold text-lg">
                    <span>Total</span>
                    <span>₹{cartTotal.toFixed(2)}</span>
                  </div>
                  <SheetClose asChild>
                    <Button asChild className="w-full" size="lg">
                      <Link href="/checkout">Proceed to Checkout</Link>
                    </Button>
                  </SheetClose>
                </div>
              </SheetFooter>
            </>
          ) : (
            <div className="flex-grow flex flex-col items-center justify-center text-center">
              <p className="text-lg font-semibold">Your cart is empty</p>
              <p className="text-muted-foreground mt-2">
                Add some delicious food to get started!
              </p>
              <SheetClose asChild>
                <Button asChild variant="outline" className="mt-4">
                  <Link href="/menu">Browse Menu</Link>
                </Button>
              </SheetClose>
            </div>
          )}
        </SheetContent>
      </Sheet>
      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action will remove "{itemToDelete?.name}" from your cart.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setIsAlertOpen(false)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive hover:bg-destructive/90">
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
