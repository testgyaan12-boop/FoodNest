import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { getOrder } from '@/lib/data';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default function OrderConfirmationPage({
  params,
}: {
  params: { orderId: string };
}) {
  const order = getOrder(params.orderId);

  if (!order) {
    notFound();
  }

  return (
    <>
      <PageHeader title="Chai Nashta Wala" />
      <main className="container mx-auto px-4 py-12 md:py-24">
        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <div className="mx-auto bg-primary/10 rounded-full h-16 w-16 flex items-center justify-center">
                <CheckCircle className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="text-3xl font-headline mt-4">Thank You For Your Order!</CardTitle>
            <CardDescription>
              Your order <span className="font-semibold text-primary">{order.id}</span> has been placed successfully.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Separator />
            <h3 className="text-lg font-semibold my-4">Order Summary</h3>
            <div className="space-y-2">
                {order.items.map(cartItem => (
                    <div key={cartItem.item.id} className="flex justify-between items-start">
                        <div>
                            <p className="font-medium">{cartItem.item.name}</p>
                            <p className="text-sm text-muted-foreground">Qty: {cartItem.quantity}</p>
                        </div>
                        <p className="font-medium">${(cartItem.item.price * cartItem.quantity).toFixed(2)}</p>
                    </div>
                ))}
            </div>
            <Separator className="my-4"/>
            <div className="flex justify-between items-center font-bold text-xl">
                <p>Total</p>
                <p>${order.total.toFixed(2)}</p>
            </div>
          </CardContent>
          <CardFooter className='flex-col gap-4'>
            <p className="text-sm text-muted-foreground text-center">We've started working on your order and will notify you once it's ready for {order.orderType.toLowerCase()}.</p>
            <Button asChild variant="outline">
              <Link href="/menu">Continue Shopping</Link>
            </Button>
          </CardFooter>
        </Card>
      </main>
    </>
  );
}
