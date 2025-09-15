'use client';

import { useState, useEffect, useMemo } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getOrders, updateOrderStatus } from '@/lib/data';
import type { Order, OrderStatus } from '@/lib/types';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { format, isToday } from 'date-fns';
import { Search, Package, PackageCheck, PackageX, CookingPot, Bike, History, User, Download, Copy, XCircle } from 'lucide-react';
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
import { handleDownloadPdf } from '@/lib/receipt';
import { Receipt } from '@/components/receipt/Receipt';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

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


const OrderCard = ({ 
  order, 
  onCopy, 
  onCancel, 
  showCancel 
}: { 
  order: Order, 
  onCopy: (id: string) => void,
  onCancel: (order: Order) => void,
  showCancel?: boolean,
}) => {
    const canCancel = showCancel && (order.status === 'Pending' || order.status === 'Preparing');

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
                <div className="flex flex-col gap-2">
                  <Button variant="outline" className="w-full" onClick={() => handleDownloadPdf(order.id)}>
                      <Download className="mr-2 h-4 w-4" />
                      Download Receipt
                  </Button>
                  {canCancel && (
                    <Button variant="destructive" className="w-full" onClick={() => onCancel(order)}>
                      <XCircle className="mr-2 h-4 w-4" />
                      Cancel Order
                    </Button>
                  )}
                </div>
            </CardContent>
        </Card>
    )
}

export default function OrderTrackingPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isCancelAlertOpen, setIsCancelAlertOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const { toast } = useToast();
  
  const refreshOrders = () => {
    // In a real app, you'd fetch this from a server
    setOrders(getOrders());
  };

  useEffect(() => {
    refreshOrders();
  }, []);
  
  const todaysOrders = useMemo(() => orders.filter(o => isToday(o.createdAt)), [orders]);
  
  const handleCopy = (id: string) => {
    navigator.clipboard.writeText(id);
    toast({
        title: "Copied!",
        description: "Order ID has been copied to your clipboard.",
    });
  }

  const handleCancelRequest = (order: Order) => {
    setSelectedOrder(order);
    setIsCancelAlertOpen(true);
  }

  const confirmCancel = () => {
    if (selectedOrder) {
        updateOrderStatus(selectedOrder.id, 'Cancelled');
        refreshOrders();
        toast({
            variant: 'destructive',
            title: 'Order Cancelled',
            description: `Your order ${selectedOrder.id} has been cancelled.`,
        })
    }
    setIsCancelAlertOpen(false);
    setSelectedOrder(null);
  }

  const renderOrderList = (orderList: Order[], showCancel: boolean) => (
    <div className="space-y-4">
      {orderList.length > 0 ? (
        orderList.map(order => (
          <OrderCard 
            key={order.id} 
            order={order} 
            onCopy={handleCopy} 
            onCancel={handleCancelRequest} 
            showCancel={showCancel}
          />
        ))
      ) : (
        <Card>
          <CardContent className="p-6">
            <p className="text-center text-muted-foreground">No orders to display.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );

  return (
    <>
      <PageHeader title="Chai Nashta Wala" />
      <main className="container mx-auto px-4 py-12 md:py-24">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-headline font-bold text-center mb-2">Your Orders</h1>
          <p className="text-muted-foreground text-center mb-8">View your recent and past orders.</p>
          
          <Tabs defaultValue="today" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="today">Today's Orders</TabsTrigger>
              <TabsTrigger value="all">All Orders</TabsTrigger>
            </TabsList>
            <TabsContent value="today" className="mt-4">
              {renderOrderList(todaysOrders, true)}
            </TabsContent>
            <TabsContent value="all" className="mt-4">
              {renderOrderList(orders, false)}
            </TabsContent>
          </Tabs>

        </div>
      </main>

       <AlertDialog open={isCancelAlertOpen} onOpenChange={setIsCancelAlertOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirm Order Cancellation</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to cancel order <strong>{selectedOrder?.id}</strong>? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setIsCancelAlertOpen(false)}>Back</AlertDialogCancel>
              <AlertDialogAction onClick={confirmCancel} className="bg-destructive hover:bg-destructive/90">Yes, Cancel Order</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

      {/* Hidden receipts for PDF generation */}
      <div className="absolute -left-[9999px] -top-[9999px] opacity-0">
        {orders.map(order => <Receipt key={order.id} order={order} />)}
      </div>
    </>
  );
}
