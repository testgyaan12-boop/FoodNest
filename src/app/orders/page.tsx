'use client';

import { useState, useEffect } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { getOrder, getOrders } from '@/lib/data';
import type { Order } from '@/lib/types';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { Search, Package, PackageCheck, PackageX, CookingPot, Bike, History, User, Download, Copy } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { handleDownloadPdf } from '@/lib/receipt';
import { Receipt } from '@/components/receipt/Receipt';
import { useToast } from '@/hooks/use-toast';

const OrderStatusInfo = ({ status }: { status: Order['status'] }) => {
  const statusConfig = {
    Pending: { icon: Package, text: 'Your order has been received.' },
    Preparing: { icon: CookingPot, text: 'Your order is being prepared in the kitchen.' },
    'Out for Delivery': { icon: Bike, text: 'Your order is on its way to you!' },
    Completed: { icon: PackageCheck, text: 'Your order has been completed.' },
    Cancelled: { icon: PackageX, text: 'Your order has been cancelled.' },
  };

  const { icon: Icon, text } = statusConfig[status];

  return (
    <div className="mt-4">
      <h3 className="text-base font-semibold">Order Status</h3>
      <div className="flex items-center gap-4 mt-2">
        <Badge variant={getStatusBadgeVariant(status)} className="text-sm">
          {status}
        </Badge>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Icon className="h-4 w-4" />
          <p>{text}</p>
        </div>
      </div>
    </div>
  );
};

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


const OrderCard = ({ order, onCopy }: { order: Order, onCopy: (id: string) => void }) => {
    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <div className="flex items-center gap-2">
                             <CardTitle className="text-xl">Order {order.id}</CardTitle>
                             <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onCopy(order.id)}>
                                <Copy className="h-4 w-4" />
                                <span className="sr-only">Copy Order ID</span>
                             </Button>
                        </div>
                        <CardDescription>
                            Placed on {format(order.createdAt, 'PPp')}
                        </CardDescription>
                    </div>
                    <Badge variant={getStatusBadgeVariant(order.status)}>{order.status}</Badge>
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <User className="h-4 w-4" />
                    <span>{order.customerName}</span>
                </div>
                <div className="space-y-2">
                    {order.items.map(cartItem => (
                        <div key={cartItem.item.id} className="flex justify-between items-start text-sm">
                            <div>
                                <p className="font-medium">{cartItem.item.name}</p>
                                <p className="text-xs text-muted-foreground">Qty: {cartItem.quantity}</p>
                            </div>
                            <p className="font-medium">₹{(cartItem.item.price * cartItem.quantity).toFixed(2)}</p>
                        </div>
                    ))}
                </div>
                <Separator className="my-4"/>
                <div className="flex justify-between items-center font-bold text-lg">
                    <p>Total</p>
                    <p>₹{order.total.toFixed(2)}</p>
                </div>
                <Separator className="my-4"/>
                <Button variant="outline" className="w-full" onClick={() => handleDownloadPdf(order.id)}>
                    <Download className="mr-2 h-4 w-4" />
                    Download Receipt
                </Button>
            </CardContent>
        </Card>
    )
}

export default function OrderTrackingPage() {
  const [orderId, setOrderId] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);
  const [allOrders, setAllOrders] = useState<Order[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [wasSearched, setWasSearched] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setAllOrders(getOrders());
  }, []);
  
  const handleCopy = (id: string) => {
    navigator.clipboard.writeText(id);
    toast({
        title: "Copied!",
        description: "Order ID has been copied to your clipboard.",
    });
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchedOrder(null);
    setWasSearched(true);
    setError(null);
    
    if (!orderId.trim()) {
      setError('Please enter an Order ID.');
      return;
    }
    const foundOrder = getOrder(orderId.trim());
    if(foundOrder) {
      setSearchedOrder(foundOrder);
    } else {
      setError('No order found with that ID. Please check the ID and try again.');
    }
  };

  const clearSearch = () => {
    setOrderId('');
    setSearchedOrder(null);
    setWasSearched(false);
    setError(null);
  }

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
             {wasSearched && (
              <Button type="button" variant="outline" onClick={clearSearch}>
                Clear
              </Button>
            )}
          </form>

          {wasSearched && (
            <div className="fade-in mb-12">
              {error && (
                 <Alert variant="destructive">
                  <PackageX className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {searchedOrder && (
                <div>
                  <h2 className="text-2xl font-headline font-bold mb-4">Search Result</h2>
                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-2">
                        <CardTitle>Order {searchedOrder.id}</CardTitle>
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleCopy(searchedOrder.id)}>
                           <Copy className="h-4 w-4" />
                           <span className="sr-only">Copy Order ID</span>
                        </Button>
                      </div>
                      <CardDescription>
                        Placed on {format(searchedOrder.createdAt, 'PPp')}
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
                      <Separator className="my-4"/>
                       <Button variant="outline" className="w-full" onClick={() => handleDownloadPdf(searchedOrder.id)}>
                        <Download className="mr-2 h-4 w-4" />
                        Download Receipt
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          )}

          {!wasSearched && (
            <div>
              <h2 className="text-2xl font-headline font-bold mb-4 flex items-center gap-2">
                <History className="h-6 w-6"/>
                All Orders
              </h2>
               <div className="space-y-4">
                {allOrders.map(order => (
                    <OrderCard key={order.id} order={order} onCopy={handleCopy} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      {/* Hidden receipts for PDF generation */}
      <div className="absolute -left-[9999px] -top-[9999px] opacity-0">
        {allOrders.map(order => <Receipt key={order.id} order={order} />)}
        {searchedOrder && <Receipt order={searchedOrder} />}
      </div>
    </>
  );
}
