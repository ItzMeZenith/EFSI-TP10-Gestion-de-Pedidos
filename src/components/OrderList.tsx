import React from 'react';
import { OrderListProps } from '../types';
import OrderItem from './OrderItem';

const OrderList: React.FC<OrderListProps> = ({ orders }) => {
  if (orders.length === 0) {
    return (
      <div className="order-list">
        <div style={{ padding: '40px', textAlign: 'center', color: '#6c757d' }}>
          <h3>No hay pedidos disponibles</h3>
          <p>Los pedidos aparecerán aquí cuando estén disponibles.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="order-list">
      {orders.map((order) => (
        <OrderItem key={order.id} order={order} />
      ))}
    </div>
  );
};

export default OrderList;
