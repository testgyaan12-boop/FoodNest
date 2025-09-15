export type Category = {
  id: string;
  name: string;
};

export type FoodItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageId: string;
};

export type CartItem = {
  item: FoodItem;
  quantity: number;
};

export type OrderStatus = 'Pending' | 'Preparing' | 'Out for Delivery' | 'Completed' | 'Cancelled';

export type Order = {
  id: string;
  customerName: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  orderType: 'Delivery' | 'Pickup' | 'Dine-in';
  address?: string;
  contactNumber?: string;
  tableId?: string;
  createdAt: Date;
};
