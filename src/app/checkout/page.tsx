'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { PageHeader } from '@/components/layout/PageHeader';
import { useCart } from '@/hooks/use-cart';
import { addOrder } from '@/lib/data';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';

const formSchema = z
  .object({
    customerName: z.string().min(2, 'Name must be at least 2 characters.'),
    contactNumber: z.string().min(10, 'Please enter a valid phone number.'),
    orderType: z.enum(['Delivery', 'Pickup']),
    address: z.string().optional(),
    deliveryTime: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.orderType === 'Delivery') {
        return !!data.address && data.address.length > 5;
      }
      return true;
    },
    {
      message: 'A valid address is required for delivery.',
      path: ['address'],
    }
  );

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      customerName: '',
      contactNumber: '',
      orderType: 'Delivery',
      address: '',
      deliveryTime: 'ASAP',
    },
  });

  const orderType = form.watch('orderType');

  function onSubmit(values: z.infer<typeof formSchema>) {
    const newOrder = addOrder({
      ...values,
      items: cartItems,
      total: cartTotal,
      status: 'Pending',
      tableId: undefined,
    });
    
    toast({
      title: "Order Placed!",
      description: "We've received your order and are getting it ready.",
    });

    clearCart();
    router.push(`/order-confirmation/${newOrder.id}`);
  }
  
  if (cartItems.length === 0) {
    return (
      <>
        <PageHeader title="Chai Nashta Wala" />
        <div className="container py-12 text-center">
            <h1 className="text-2xl font-bold">Your cart is empty.</h1>
            <p className="text-muted-foreground mt-2">Add items to your cart before checking out.</p>
            <Button asChild className="mt-4"><a href="/menu">Browse Menu</a></Button>
        </div>
      </>
    )
  }

  return (
    <>
      <PageHeader title="Chai Nashta Wala" />
      <div className="container py-12">
        <h1 className="text-4xl font-headline font-bold text-center mb-8">
          Checkout
        </h1>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Your Information</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-6"
                  >
                    <FormField
                      control={form.control}
                      name="customerName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="contactNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Contact Number</FormLabel>
                          <FormControl>
                            <Input placeholder="555-123-4567" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="orderType"
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <FormLabel>Order Type</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="flex gap-4"
                            >
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="Delivery" />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  Delivery
                                </FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="Pickup" />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  Pickup
                                </FormLabel>
                              </FormItem>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    {orderType === 'Delivery' && (
                      <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Delivery Address</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="123 Main St, Anytown"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}
                    <Button type="submit" className="w-full" size="lg">
                      Place Order - ₹{cartTotal.toFixed(2)}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
          <div className="space-y-4">
             <Card>
                <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent>
                {cartItems.map(cartItem => (
                    <div key={cartItem.item.id} className="flex justify-between items-start py-2">
                        <div>
                            <p className="font-semibold">{cartItem.item.name}</p>
                            <p className="text-sm text-muted-foreground">Qty: {cartItem.quantity}</p>
                        </div>
                        <p className="font-medium">₹{(cartItem.item.price * cartItem.quantity).toFixed(2)}</p>
                    </div>
                ))}
                <Separator className="my-4" />
                <div className="flex justify-between items-center font-bold text-lg">
                    <p>Total</p>
                    <p>₹{cartTotal.toFixed(2)}</p>
                </div>
                </CardContent>
             </Card>
          </div>
        </div>
      </div>
    </>
  );
}
