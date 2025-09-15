'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { getOrder } from '@/lib/data';
import type { Order } from '@/lib/types';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { Search, Package, PackageCheck, PackageX, CookingPot, Bike } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const OrderStatusInfo = ({ status }: { status: Order['status'] }) => {
  const statusConfig = {
    Pending: { icon: Package, text: 'Your order has been received.' },
    Preparing: { icon: CookingPot, text: 'Your order is being prepared in the kitchen.' },
    'Out for Delivery': { icon: Bike, text: 'Your order is on its way to you!' },
    Completed: { icon: PackageCheck, text: 'Your order has been completed.' },
    Cancelled: { icon: PackageX, text: 'Your order has been cancelled.' },
  };

  const { icon: Icon, text } = statusConfig[status];

  const getStatusBadgeVariant = (status: Order['status']) => {
    switch (status) {
      case 'Completed':
        return 'default';
      case 'Preparing':
      case 'Out for Delivery':
        return 'secondary';
      case 'Cancelled':
        return 'destructive';
      case 'Pending':
      default:
        return 'outline';
    }
  };

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold">Order Status</h3>
      <div className="flex items-center gap-4 mt-2">
        <Badge variant={getStatusBadgeVariant(status)} className="text-base px-4 py-2">
          {status}
        </Badge>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Icon className="h-5 w-5" />
          <p>{text}</p>
        </div>
      </div>
    </div>
  );
};


export default function OrderTrackingPage() {
  const [orderId, setOrderId] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [wasSearched, setWasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) {
      setError('Please enter an Order ID.');
      setSearchedOrder(null);
      setWasSearched(false);
      return;
    }
    const foundOrder = getOrder(orderId.trim());
    setSearchedOrder(foundOrder ?? null);
    setError(foundOrder ? null : 'No order found with that ID. Please check the ID and try again.');
    setWasSearched(true);
  };

  return (
    <>
      <PageHeader title="Chai Nashta Wala" />
      <main className="container mx-auto px-4 py-12 md:py-24">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-headline font-bold text-center mb-2">Track Your Order</h1>
          <p className="text-muted-foreground text-center mb-8">Enter your order ID to see its status and details.</p>
          
          <form onSubmit={handleSearch} className="flex gap-2 mb-8">
            <Input
              type="text"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="Enter your Order ID (e.g., ORD-001)"
              className="flex-grow"
            />
            <Button type="submit" className="gap-2">
              <Search className="h-4 w-4" />
              Track
            </Button>
          </form>

          {wasSearched && (
            <div className="fade-in">
              {error && (
                 <Alert variant="destructive">
                  <PackageX className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {searchedOrder && (
                <Card>
                  <CardHeader>
                    <CardTitle>Order Details</CardTitle>
                    <CardDescription>
                      Order <span className="font-semibold text-primary">{searchedOrder.id}</span> placed on {format(searchedOrder.createdAt, 'PPp')}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {searchedOrder.items.map(cartItem => (
                          <div key={cartItem.item.id} className="flex justify-between items-start">
                              <div>
                                  <p className="font-medium">{cartItem.item.name}</p>
                                  <p className="text-sm text-muted-foreground">Qty: {cartItem.quantity}</p>
                              </div>
                              <p className="font-medium">₹{(cartItem.item.price * cartItem.quantity).toFixed(2)}</p>
                          </div>
                      ))}
                    </div>
                    <Separator className="my-4"/>
                    <div className="flex justify-between items-center font-bold text-xl">
                        <p>Total</p>
                        <p>₹{searchedOrder.total.toFixed(2)}</p>
                    </div>
                    <Separator className="my-4"/>
                    <OrderStatusInfo status={searchedOrder.status} />
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
