import React from 'react';
import { OrderStatsProps } from '../types';

const OrderStats: React.FC<OrderStatsProps> = ({ total, pending, shipped, delivered }) => {
  return (
    <div className="stats-section">
      <h3>Estadísticas Generales</h3>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{total}</div>
          <div className="stat-label">Total de Pedidos</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{pending}</div>
          <div className="stat-label">Pendientes</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{shipped}</div>
          <div className="stat-label">Enviados</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{delivered}</div>
          <div className="stat-label">Entregados</div>
        </div>
      </div>
    </div>
  );
};

export default OrderStats;
