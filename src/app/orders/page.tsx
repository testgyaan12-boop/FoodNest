'use client';

import { useState, useEffect, useMemo } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getOrders, updateOrderStatus, getOrder } from '@/lib/data';
import type { Order, OrderStatus } from '@/lib/types';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { format, isToday } from 'date-fns';
import { Search, Package, PackageCheck, PackageX, CookingPot, Bike, History, User, Download, Copy, XCircle, ChevronDown, RefreshCcw } from 'lucide-react';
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
import { Input } from '@/components/ui/input';
import { OrderStatusTracker } from '@/components/orders/OrderStatusTracker';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useCart } from '@/hooks/use-cart';
import { CartSheet } from '@/components/cart/CartSheet';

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
  onReorder,
  showCancel 
}: { 
  order: Order, 
  onCopy: (id: string) => void,
  onCancel: (order: Order) => void,
  onReorder: (order: Order) => void,
  showCancel?: boolean,
}) => {
    const canCancel = showCancel && (order.status === 'Pending' || order.status === 'Preparing');
    const [isTrackerOpen, setIsTrackerOpen] = useState(false);

    const getStatusIcon = (status: OrderStatus) => {
        switch (status) {
            case 'Pending': return Package;
            case 'Preparing': return CookingPot;
            case 'Out for Delivery': return Bike;
            case 'Completed': return PackageCheck;
            case 'Cancelled': return XCircle;
            default: return Package;
        }
    }
    const StatusIcon = getStatusIcon(order.status);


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
                 <Accordion type="single" collapsible onValueChange={(value) => setIsTrackerOpen(!!value)}>
                    <AccordionItem value="item-1" className="border-b-0">
                        <AccordionTrigger className="flex w-full items-center justify-between rounded-md bg-muted px-4 py-3 text-sm font-medium hover:no-underline">
                            <div className="flex items-center gap-3">
                                <StatusIcon className="h-5 w-5" />
                                <span>Order Status: <Badge variant={getStatusBadgeVariant(order.status)}>{order.status}</Badge></span>
                            </div>
                            <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-200 ${isTrackerOpen ? 'rotate-180' : ''}`} />
                        </AccordionTrigger>
                        <AccordionContent className="pt-4 px-1">
                           <OrderStatusTracker status={order.status} />
                           {canCancel && (
                             <>
                               <Separator className="my-4"/>
                               <div className="flex flex-col gap-2">
                                <Button variant="destructive" className="w-full" onClick={() => onCancel(order)}>
                                  <XCircle className="mr-2 h-4 w-4" />
                                  Cancel Order
                                </Button>
                               </div>
                              </>
                           )}
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
                 <div className="mt-4 flex flex-col gap-2">
                    {order.status === 'Completed' && (
                        <CartSheet>
                            <Button className="w-full" onClick={() => onReorder(order)}>
                                <RefreshCcw className="mr-2 h-4 w-4" />
                                Reorder
                            </Button>
                        </CartSheet>
                    )}
                    <Button variant="outline" className="w-full" onClick={() => handleDownloadPdf(order.id)}>
                        <Download className="mr-2 h-4 w-4" />
                        Download Receipt
                    </Button>
                 </div>
            </CardContent>
        </Card>
    )
}

export default function OrderTrackingPage() {
  const [orderId, setOrderId] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);
  const [searchError, setSearchError] = useState('');
  const [orders, setOrders] = useState<Order[]>([]);
  const [isCancelAlertOpen, setIsCancelAlertOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const { toast } = useToast();
  const { reorderItems } = useCart();
  
  const refreshOrders = () => {
    // In a real app, you'd fetch this from a server
    setOrders(getOrders());
  };

  useEffect(() => {
    refreshOrders();
  }, []);
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const foundOrder = getOrder(orderId);
    if (foundOrder) {
      setSearchedOrder(foundOrder);
      setSearchError('');
    } else {
      setSearchedOrder(null);
      setSearchError('Order not found. Please check the ID and try again.');
    }
  };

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

  const handleReorder = (order: Order) => {
    reorderItems(order.items);
  };

  const confirmCancel = () => {
    if (selectedOrder) {
        updateOrderStatus(selectedOrder.id, 'Cancelled');
        refreshOrders();
        // Also update the searched order if it's the one being cancelled
        if (searchedOrder && searchedOrder.id === selectedOrder.id) {
          setSearchedOrder({ ...searchedOrder, status: 'Cancelled' });
        }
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
            onReorder={handleReorder}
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
            <h1 className="text-4xl font-headline font-bold text-center mb-2">Track Your Order</h1>
            <p className="text-muted-foreground text-center mb-8">Enter your order ID to see the latest status.</p>
            <Card className="mb-8">
                <CardContent className="p-6">
                    <form onSubmit={handleSearch} className="flex gap-2">
                        <Input
                            type="text"
                            value={orderId}
                            onChange={e => setOrderId(e.target.value)}
                            placeholder="Enter your Order ID (e.g., ORD-001)"
                            className="flex-grow"
                        />
                        <Button type="submit">
                            <Search className="mr-2 h-4 w-4" />
                            Track
                        </Button>
                    </form>
                    {searchError && <p className="text-destructive text-sm mt-2">{searchError}</p>}
                </CardContent>
            </Card>

            {searchedOrder && (
                <div className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">Search Result</h2>
                     <OrderCard 
                        order={searchedOrder} 
                        onCopy={handleCopy} 
                        onCancel={handleCancelRequest}
                        onReorder={handleReorder}
                        showCancel={isToday(searchedOrder.createdAt)}
                    />
                </div>
            )}
            
            <div className="mt-12">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-headline font-bold">Your Order History</h2>
                    <p className="text-muted-foreground">View your recent and past orders.</p>
                </div>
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
