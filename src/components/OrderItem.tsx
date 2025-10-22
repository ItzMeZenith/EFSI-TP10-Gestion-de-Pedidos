import React from 'react';
import { OrderItemProps, OrderStatus } from '../types';

const OrderItem: React.FC<OrderItemProps> = ({ order }) => {
  const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const getStatusClass = (status: OrderStatus): string => {
    return `order-status status-${status}`;
  };

  const getStatusText = (status: OrderStatus): string => {
    const statusMap = {
      pending: 'Pendiente',
      shipped: 'Enviado',
      delivered: 'Entregado'
    };
    return statusMap[status];
  };

  const calculateTotal = (): number => {
    return order.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <div className="order-item">
      <div className="order-header">
        <div className="order-id">Pedido #{order.id}</div>
        <div className={getStatusClass(order.status)}>
          {getStatusText(order.status)}
        </div>
      </div>
      
      <div className="order-customer">
        <strong>Cliente:</strong> {order.customer}
      </div>
      
      <div className="order-date">
        <strong>Fecha:</strong> {formatDate(order.date)}
      </div>
      
      <div className="order-products">
        <h4>Productos:</h4>
        {order.items.map((item, index) => (
          <div key={index} className="product-item">
            <div className="product-name">{item.name}</div>
            <div className="product-quantity">Cantidad: {item.quantity}</div>
            <div className="product-price">${item.price.toFixed(2)}</div>
          </div>
        ))}
        <div className="product-item" style={{ borderTop: '2px solid #dee2e6', marginTop: '10px', paddingTop: '10px' }}>
          <div className="product-name"><strong>Total</strong></div>
          <div className="product-price"><strong>${calculateTotal().toFixed(2)}</strong></div>
        </div>
      </div>
    </div>
  );
};

export default OrderItem;
