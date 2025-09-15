import type { Category, FoodItem, Order, StaffMember } from './types';

let categories: Category[] = [
  { id: 'pastas', name: 'Pastas' },
  { id: 'pizzas', name: 'Pizzas' },
  { id: 'salads', name: 'Salads' },
  { id: 'desserts', name: 'Desserts' },
  { id: 'mains', name: 'Mains' },
];

let menuItems: FoodItem[] = [
  {
    id: '1',
    name: 'Spaghetti Carbonara',
    description: 'Classic Roman pasta with eggs, cheese, pancetta, and pepper.',
    price: 15.99,
    category: 'pastas',
    imageIds: ['spaghetti-carbonara', 'spaghetti-carbonara-2'],
  },
  {
    id: '2',
    name: 'Margherita Pizza',
    description: 'Simple and delicious pizza with San Marzano tomatoes, fresh mozzarella, basil, and olive oil.',
    price: 13.99,
    category: 'pizzas',
    imageIds: ['margherita-pizza', 'margherita-pizza-2'],
  },
  {
    id: '3',
    name: 'Caesar Salad',
    description: 'Crisp romaine lettuce with Caesar dressing, croutons, and Parmesan cheese.',
    price: 9.99,
    category: 'salads',
    imageIds: ['caesar-salad'],
  },
  {
    id: '4',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with a gooey molten center, served with vanilla ice cream.',
    price: 8.99,
    category: 'desserts',
    imageIds: ['chocolate-lava-cake'],
  },
  {
    id: '5',
    name: 'Grilled Salmon',
    description: 'Perfectly grilled salmon fillet served with a side of asparagus and lemon wedge.',
    price: 22.99,
    category: 'mains',
    imageIds: ['grilled-salmon'],
  },
  {
    id: '6',
    name: 'Classic Beef Burger',
    description: 'A juicy beef patty with lettuce, tomato, onion, and our special sauce in a brioche bun.',
    price: 14.99,
    category: 'mains',
    imageIds: ['beef-burger'],
  },
  {
    id: '7',
    name: 'Veggie Stir-Fry',
    description: 'A mix of fresh, crisp vegetables stir-fried in a savory soy-ginger sauce, served with rice.',
    price: 13.99,
    category: 'mains',
    imageIds: ['veggie-stir-fry'],
  },
  {
    id: '8',
    name: 'Tiramisu',
    description: 'A coffee-flavoured Italian dessert. Ladyfingers dipped in coffee, layered with a whipped mixture of eggs, sugar, and mascarpone cheese.',
    price: 8.50,
    category: 'desserts',
    imageIds: ['tiramisu'],
  },
];

let orders: Order[] = [
  {
    id: 'ORD-001',
    customerName: 'John Doe',
    items: [{ item: menuItems[0], quantity: 1 }, { item: menuItems[2], quantity: 2 }],
    total: 35.97,
    status: 'Preparing',
    orderType: 'Delivery',
    address: '123 Main St, Anytown, USA',
    contactNumber: '555-1234',
    createdAt: new Date(Date.now() - 1000 * 60 * 5),
  },
  {
    id: 'ORD-002',
    customerName: 'Table 5',
    items: [{ item: menuItems[1], quantity: 1 }],
    total: 13.99,
    status: 'Completed',
    orderType: 'Dine-in',
    tableId: '5',
    createdAt: new Date(Date.now() - 1000 * 60 * 15),
  },
  {
    id: 'ORD-003',
    customerName: 'Jane Smith',
    items: [{ item: menuItems[4], quantity: 1 }, { item: menuItems[3], quantity: 1 }],
    total: 31.98,
    status: 'Pending',
    orderType: 'Pickup',
    contactNumber: '555-5678',
    createdAt: new Date(Date.now() - 1000 * 60 * 2),
  },
];

let staff: StaffMember[] = [
    { id: 'staff-1', name: 'Mario Rossi', role: 'Chef', phone: '555-0101', email: 'mario.r@chainashtawala.com' },
    { id: 'staff-2', name: 'Luigi Verdi', role: 'Waiter', phone: '555-0102', email: 'luigi.v@chainashtawala.com' },
    { id: 'staff-3', name: 'Isabella Bianchi', role: 'Manager', phone: '555-0103', email: 'isabella.b@chainashtawala.com' },
];


export function getCategories(): Category[] {
  return categories;
}

export function addCategory(category: Omit<Category, 'id'>): Category {
    const newCategory: Category = {
        ...category,
        id: category.name.toLowerCase().replace(/\s+/g, '-'),
    };
    categories.push(newCategory);
    return newCategory;
}

export function updateCategory(id: string, updates: Partial<Category>): Category | undefined {
    const categoryIndex = categories.findIndex(c => c.id === id);
    if (categoryIndex !== -1) {
        categories[categoryIndex] = { ...categories[categoryIndex], ...updates };
        return categories[categoryIndex];
    }
    return undefined;
}

export function deleteCategory(id: string): boolean {
    const initialLength = categories.length;
    categories = categories.filter(c => c.id !== id);
    return categories.length < initialLength;
}

export function getMenuItems(category?: string): FoodItem[] {
  if (category) {
    return menuItems.filter((item) => item.category === category);
  }
  return menuItems;
}

export function getMenuItem(id: string): FoodItem | undefined {
  return menuItems.find((item) => item.id === id);
}

export function getOrders(): Order[] {
  return orders.sort((a,b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export function getOrder(id:string): Order | undefined {
  return orders.find(o => o.id === id);
}

export function addOrder(order: Omit<Order, 'id' | 'createdAt'>): Order {
  const newOrder: Order = {
    ...order,
    id: `ORD-${String(orders.length + 1).padStart(3, '0')}`,
    createdAt: new Date(),
  };
  orders.push(newOrder);
  return newOrder;
}

export function updateOrderStatus(id: string, status: Order['status']): Order | undefined {
  const orderIndex = orders.findIndex(o => o.id === id);
  if (orderIndex !== -1) {
    orders[orderIndex].status = status;
    return orders[orderIndex];
  }
  return undefined;
}

export function addMenuItem(item: Omit<FoodItem, 'id'>): FoodItem {
  const newItem: FoodItem = {
    ...item,
    id: String(menuItems.length + 1),
  };
  menuItems.push(newItem);
  return newItem;
}

export function updateMenuItem(id: string, updates: Partial<FoodItem>): FoodItem | undefined {
  const itemIndex = menuItems.findIndex(i => i.id === id);
  if (itemIndex !== -1) {
    menuItems[itemIndex] = { ...menuItems[itemIndex], ...updates };
    return menuItems[itemIndex];
  }
  return undefined;
}

export function deleteMenuItem(id: string): boolean {
  const initialLength = menuItems.length;
  menuItems = menuItems.filter(i => i.id !== id);
  return menuItems.length < initialLength;
}

export function getStaff(): StaffMember[] {
    return staff;
}

export function addStaffMember(member: Omit<StaffMember, 'id'>): StaffMember {
    const newMember: StaffMember = {
        ...member,
        id: `staff-${staff.length + 1}`,
    };
    staff.push(newMember);
    return newMember;
}

export function updateStaffMember(id: string, updates: Partial<StaffMember>): StaffMember | undefined {
    const memberIndex = staff.findIndex(s => s.id === id);
    if (memberIndex !== -1) {
        staff[memberIndex] = { ...staff[memberIndex], ...updates };
        return staff[memberIndex];
    }
    return undefined;
}

export function deleteStaffMember(id: string): boolean {
    const initialLength = staff.length;
    staff = staff.filter(s => s.id !== id);
    return staff.length < initialLength;
}
