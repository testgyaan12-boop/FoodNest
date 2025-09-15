'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getOrders, updateOrderStatus } from '@/lib/data';
import type { Order, OrderStatus } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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
import { Badge } from '@/components/ui/badge';
import { format, isToday } from 'date-fns';
import { ShoppingCart, Hourglass, RefreshCw, CheckCircle2, User, Calendar, Download, MoreHorizontal, XCircle, Copy, Search } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { handleDownloadPdf } from '@/lib/receipt';
import { Receipt } from '@/components/receipt/Receipt';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isStatusAlertOpen, setIsStatusAlertOpen] = useState(false);
  const [isCancelAlertOpen, setIsCancelAlertOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [newStatus, setNewStatus] = useState<OrderStatus | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    setOrders(getOrders());
  }, []);

  const refreshOrders = () => {
    setOrders(getOrders());
  }

  const orderStats = useMemo(() => {
    return {
      total: orders.length,
      pending: orders.filter((o) => o.status === 'Pending').length,
      processing: orders.filter((o) => o.status === 'Preparing' || o.status === 'Out for Delivery').length,
      completed: orders.filter((o) => o.status === 'Completed').length,
    };
  }, [orders]);

  const filterOrders = (orderList: Order[]) => {
    if (!searchTerm) return orderList;
    const lowercasedTerm = searchTerm.toLowerCase();
    return orderList.filter(order =>
        order.id.toLowerCase().includes(lowercasedTerm) ||
        order.customerName.toLowerCase().includes(lowercasedTerm) ||
        order.status.toLowerCase().includes(lowercasedTerm)
    );
  }

  const todaysOrders = useMemo(() => {
      return orders.filter(o => isToday(o.createdAt));
  }, [orders]);
  
  const filteredTodaysOrders = useMemo(() => filterOrders(todaysOrders), [todaysOrders, searchTerm]);
  const filteredAllOrders = useMemo(() => filterOrders(orders), [orders, searchTerm]);
  
  const handleStatusChangeRequest = (orderId: string, status: OrderStatus) => {
    const order = orders.find(o => o.id === orderId);
    if(order && order.status !== status) {
        setSelectedOrder(order);
        setNewStatus(status);
        setIsStatusAlertOpen(true);
    }
  };

  const confirmStatusChange = () => {
    if (selectedOrder && newStatus) {
      updateOrderStatus(selectedOrder.id, newStatus);
      refreshOrders();
      toast({
        title: 'Status Updated',
        description: `Order ${selectedOrder.id} is now "${newStatus}".`,
      })
    }
    setIsStatusAlertOpen(false);
    setSelectedOrder(null);
    setNewStatus(null);
  };
  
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
            description: `Order ${selectedOrder.id} has been cancelled.`,
        })
    }
    setIsCancelAlertOpen(false);
    setSelectedOrder(null);
  }
  
  const handleCopy = (id: string) => {
    navigator.clipboard.writeText(id);
    toast({
        title: "Copied!",
        description: "Order ID has been copied to your clipboard.",
    });
  }

  const getStatusBadgeVariant = (status: OrderStatus) => {
    switch (status) {
      case 'Completed':
        return 'default';
      case 'Preparing':
        return 'secondary';
      case 'Out for Delivery':
        return 'secondary';
      case 'Cancelled':
        return 'destructive';
      case 'Pending':
      default:
        return 'outline';
    }
  };

  const renderOrderTable = (orderList: Order[]) => (
    <Table className="hidden md:table">
      <TableHeader>
        <TableRow>
          <TableHead>Order ID</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead>Total</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orderList.map((order) => (
          <TableRow key={order.id}>
            <TableCell className="font-medium">
                <div className="flex items-center gap-2">
                    <span>{order.id}</span>
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleCopy(order.id)}>
                        <Copy className="h-4 w-4" />
                        <span className="sr-only">Copy Order ID</span>
                    </Button>
                </div>
            </TableCell>
            <TableCell>{order.customerName}</TableCell>
            <TableCell>₹{order.total.toFixed(2)}</TableCell>
            <TableCell>{format(order.createdAt, 'PPp')}</TableCell>
            <TableCell>
              <Badge variant={getStatusBadgeVariant(order.status)}>
                {order.status}
              </Badge>
            </TableCell>
            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button aria-haspopup="true" size="icon" variant="ghost">
                    <MoreHorizontal className="h-4 w-4" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                   <DropdownMenuItem
                      onSelect={() => handleDownloadPdf(order.id)}
                    >
                      <Download className="mr-2 h-4 w-4"/>
                      Download Receipt
                  </DropdownMenuItem>
                  {isToday(order.createdAt) && order.status !== 'Cancelled' && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onSelect={() => handleCancelRequest(order)}
                        className="text-destructive"
                      >
                        <XCircle className="mr-2 h-4 w-4" />
                        Cancel Order
                      </DropdownMenuItem>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  const renderOrderCards = (orderList: Order[]) => (
     <div className="grid gap-4 md:hidden">
      {orderList.map((order) => (
        <Card key={order.id} className="p-4">
          <div className="flex justify-between items-start">
            <div>
              <div className="font-semibold flex items-center">
                <span>{order.id}</span>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleCopy(order.id)}>
                    <Copy className="h-4 w-4" />
                    <span className="sr-only">Copy Order ID</span>
                </Button>
              </div>
              <div className="text-sm text-muted-foreground flex items-center gap-1"><User className="h-3 w-3"/>{order.customerName}</div>
              <div className="text-sm text-muted-foreground flex items-center gap-1">₹{order.total.toFixed(2)}</div>
            </div>
            <Badge variant={getStatusBadgeVariant(order.status)}>{order.status}</Badge>
          </div>
          <div className="text-xs text-muted-foreground mt-2 flex items-center gap-1"><Calendar className="h-3 w-3"/>{format(order.createdAt, 'PPp')}</div>
          <div className="mt-4 flex gap-2">
            <Select
                value={order.status}
                onValueChange={(value: OrderStatus) =>
                  handleStatusChangeRequest(order.id, value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Update status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Preparing">Preparing</SelectItem>
                  <SelectItem value="Out for Delivery">
                    Out for Delivery
                  </SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                  <SelectItem value="Cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon" onClick={() => handleDownloadPdf(order.id)}>
                  <Download className="h-4 w-4" />
                  <span className="sr-only">Download Receipt</span>
              </Button>
               {isToday(order.createdAt) && order.status !== 'Cancelled' && (
                <Button variant="destructive" size="icon" onClick={() => handleCancelRequest(order)}>
                  <XCircle className="h-4 w-4" />
                  <span className="sr-only">Cancel Order</span>
                </Button>
              )}
          </div>
        </Card>
      ))}
    </div>
  );

  return (
    <>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4">
          <h1 className="font-headline text-3xl font-bold">Orders</h1>
          
          {/* ----- Summary Cards ----- */}
          <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                <ShoppingCart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{orderStats.total}</div>
                <p className="text-xs text-muted-foreground">All-time order count</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending</CardTitle>
                <Hourglass className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{orderStats.pending}</div>
                <p className="text-xs text-muted-foreground">Awaiting processing</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Processing</CardTitle>
                <RefreshCw className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{orderStats.processing}</div>
                <p className="text-xs text-muted-foreground">Being prepared or delivered</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Completed</CardTitle>
                <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{orderStats.completed}</div>
                <p className="text-xs text-muted-foreground">Fulfilled orders</p>
              </CardContent>
            </Card>
          </div>

          {/* ----- Order List ----- */}
          <Card>
            <CardHeader>
              <CardTitle>Order Management</CardTitle>
              <CardDescription>View and manage all incoming orders.</CardDescription>
            </CardHeader>
            <CardContent>
               <Tabs defaultValue="today" className="w-full">
                <div className="flex items-center gap-4">
                  <TabsList className="grid w-full grid-cols-2 max-w-sm">
                    <TabsTrigger value="today">Today&apos;s Orders</TabsTrigger>
                    <TabsTrigger value="all">All Orders</TabsTrigger>
                  </TabsList>
                  <div className="relative flex-1">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="search"
                      placeholder="Search orders..."
                      className="pl-8"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <TabsContent value="today" className="mt-4">
                  {renderOrderTable(filteredTodaysOrders)}
                  {renderOrderCards(filteredTodaysOrders)}
                </TabsContent>
                <TabsContent value="all" className="mt-4">
                  {renderOrderTable(filteredAllOrders)}
                  {renderOrderCards(filteredAllOrders)}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        <AlertDialog open={isStatusAlertOpen} onOpenChange={setIsStatusAlertOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirm Status Change</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to change the status of order <strong>{selectedOrder?.id}</strong> from "{selectedOrder?.status}" to "{newStatus}"?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setIsStatusAlertOpen(false)}>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={confirmStatusChange}>Confirm</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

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
              <AlertDialogAction onClick={confirmCancel} className="bg-destructive hover:bg-destructive/90">Cancel Order</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </main>
      {/* Hidden receipts for PDF generation */}
      <div className="absolute -left-[9999px] -top-[9999px] opacity-0">
        {orders.map(order => <Receipt key={order.id} order={order} />)}
      </div>
    </>
  );
}
