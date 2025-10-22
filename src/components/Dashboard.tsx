import React, { useState, useMemo } from 'react';
import { Order, OrderStatus } from '../types';
import OrderList from './OrderList';
import OrderFilter from './OrderFilter';
import OrderStats from './OrderStats';
import OrderForm from './OrderForm';

interface DashboardProps {
  initialOrders: Order[];
}

const Dashboard: React.FC<DashboardProps> = ({ initialOrders }) => {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [filter, setFilter] = useState<OrderStatus | 'all'>('all');

  const filteredOrders = useMemo(() => {
    if (filter === 'all') {
      return orders;
    }
    return orders.filter(order => order.status === filter);
  }, [orders, filter]);

  const stats = useMemo(() => {
    const total = orders.length;
    const pending = orders.filter(order => order.status === 'pending').length;
    const shipped = orders.filter(order => order.status === 'shipped').length;
    const delivered = orders.filter(order => order.status === 'delivered').length;

    return { total, pending, shipped, delivered };
  }, [orders]);

  const handleOrderSubmit = (newOrder: Omit<Order, 'id'>) => {
    const orderWithId: Order = {
      ...newOrder,
      id: Math.max(...orders.map(o => o.id), 0) + 1
    };
    setOrders(prev => [...prev, orderWithId]);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>MailAméricas</h1>
        <p>Sistema de Gestión de Pedidos</p>
      </div>

      <div className="dashboard">
        <div>
          <OrderFilter filter={filter} onFilterChange={setFilter} />
          <OrderList orders={filteredOrders} />
        </div>
        <div>
          <OrderStats {...stats} />
        </div>
      </div>

      <OrderForm onOrderSubmit={handleOrderSubmit} />
    </div>
  );
};

export default Dashboard;
