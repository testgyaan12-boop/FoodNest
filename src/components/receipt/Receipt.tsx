'use client';

import { Order } from '@/lib/types';
import { format } from 'date-fns';

export const Receipt = ({ order }: { order: Order }) => {
  return (
    <div id={`receipt-${order.id}`} className="p-8 bg-white text-black font-mono" style={{ width: '400px' }}>
      <div className="text-center mb-6">
        <h1 className="text-xl font-bold">Chai Nashta Wala</h1>
        <p className="text-xs">123 Tea Lane, Snacksville | GSTIN: YOUR_GSTIN</p>
      </div>

      <div className="text-xs mb-4">
        <div className="flex justify-between">
          <span>Order ID:</span>
          <span>{order.id}</span>
        </div>
        <div className="flex justify-between">
          <span>Date:</span>
          <span>{format(order.createdAt, 'dd/MM/yyyy hh:mm a')}</span>
        </div>
         <div className="flex justify-between">
          <span>Customer:</span>
          <span>{order.customerName}</span>
        </div>
      </div>
      
      <div className="border-t border-b border-dashed border-black py-2 my-2">
        <div className="flex justify-between font-bold text-xs">
            <span className="w-1/2">Item</span>
            <span className="w-1/4 text-center">Qty</span>
            <span className="w-1/4 text-right">Amount</span>
        </div>
        {order.items.map(cartItem => (
            <div key={cartItem.item.id} className="flex justify-between text-xs mt-1">
                <span className="w-1/2">{cartItem.item.name}</span>
                <span className="w-1/4 text-center">{cartItem.quantity}</span>
                <span className="w-1/4 text-right">₹{(cartItem.item.price * cartItem.quantity).toFixed(2)}</span>
            </div>
        ))}
      </div>

      <div className="text-xs mt-4">
        <div className="flex justify-between">
            <span>Subtotal</span>
            <span>₹{order.total.toFixed(2)}</span>
        </div>
         <div className="flex justify-between">
            <span>Taxes (GST)</span>
            <span>₹0.00</span>
        </div>
        <div className="flex justify-between font-bold text-sm mt-2 pt-2 border-t border-black">
            <span>TOTAL</span>
            <span>₹{order.total.toFixed(2)}</span>
        </div>
      </div>

      <div className="text-center mt-6 text-xs">
        <p>Thank you for your order!</p>
      </div>
    </div>
  );
};
