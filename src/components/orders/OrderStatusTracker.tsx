'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Package, CookingPot, Bike, PackageCheck, XCircle } from 'lucide-react';
import type { OrderStatus } from '@/lib/types';
import { ScrollArea, ScrollBar } from '../ui/scroll-area';

const statusSteps: { status: OrderStatus; icon: React.ElementType, description: string }[] = [
  { status: 'Pending', icon: Package, description: "We've received your order." },
  { status: 'Preparing', icon: CookingPot, description: 'Your order is being prepared.' },
  { status: 'Out for Delivery', icon: Bike, description: 'Your order is on its way.' },
  { status: 'Completed', icon: PackageCheck, description: 'Your order has been delivered.' },
];

const getStatusIndex = (status: OrderStatus) => {
  if (status === 'Cancelled') return -1;
  return statusSteps.findIndex(step => step.status === status);
}

export const OrderStatusTracker = ({ status }: { status: OrderStatus }) => {
  const currentStatusIndex = getStatusIndex(status);

  if (status === 'Cancelled') {
    return (
        <div className="flex flex-col items-center justify-center p-4 rounded-lg bg-destructive/10 text-destructive">
            <XCircle className="h-10 w-10 mb-2" />
            <h3 className="text-lg font-semibold">Order Cancelled</h3>
            <p className="text-sm">This order has been cancelled.</p>
        </div>
    )
  }

  return (
    <div>
        <h3 className="text-base font-semibold mb-4">Order Status</h3>
        <ScrollArea className="w-full">
            <div className="flex items-start pb-4 min-w-max">
            {statusSteps.map((step, index) => {
                const isCompleted = currentStatusIndex > index;
                const isCurrent = currentStatusIndex === index;
                
                return (
                <React.Fragment key={step.status}>
                    <div className="flex flex-col items-center">
                        <div
                            className={cn(
                            'flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors duration-500',
                            isCompleted || isCurrent ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-muted text-muted-foreground',
                            isCurrent && 'animate-pulse'
                            )}
                        >
                            <step.icon className="h-5 w-5" />
                        </div>
                        <p className={cn("mt-2 text-xs text-center font-medium w-24", isCurrent ? 'text-primary' : 'text-muted-foreground')}>{step.status}</p>
                    </div>
                    {index < statusSteps.length - 1 && (
                        <div className="relative flex-1 h-10 flex items-center min-w-[50px]">
                            <div className="absolute w-full h-1 bg-border top-1/2 -translate-y-1/2" />
                            <div
                                className="absolute h-1 bg-primary top-1/2 -translate-y-1/2 transition-all duration-500"
                                style={{ width: isCompleted ? '100%' : (isCurrent ? '50%' : '0%') }}
                            />
                        </div>
                    )}
                </React.Fragment>
                )
            })}
            </div>
            <ScrollBar orientation="horizontal" />
        </ScrollArea>
        <div className="mt-4 text-center text-sm text-muted-foreground p-2 bg-muted rounded-md">
            {statusSteps[currentStatusIndex]?.description || "Your order is being processed."}
        </div>
    </div>
  );
};
