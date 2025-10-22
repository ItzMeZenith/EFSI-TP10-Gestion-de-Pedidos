// Types and interfaces for the order management system

export type OrderStatus = 'pending' | 'shipped' | 'delivered';

export interface OrderItem {
  productId: number;
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: number;
  customer: string;
  items: OrderItem[];
  status: OrderStatus;
  date: Date;
}

// Component prop interfaces
export interface OrderItemProps {
  order: Order;
}

export interface OrderListProps {
  orders: Order[];
}

export interface OrderFilterProps {
  filter: OrderStatus | 'all';
  onFilterChange: (filter: OrderStatus | 'all') => void;
}

export interface OrderStatsProps {
  total: number;
  pending: number;
  shipped: number;
  delivered: number;
}

export interface OrderFormProps {
  onOrderSubmit: (order: Omit<Order, 'id'>) => void;
}

// Form data interfaces
export interface OrderFormData {
  customer: string;
  status: OrderStatus;
  items: OrderItem[];
}

export interface ProductFormData {
  productId: number;
  name: string;
  quantity: number;
  price: number;
}
