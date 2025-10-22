import React from 'react';
import { OrderFilterProps } from '../types';

const OrderFilter: React.FC<OrderFilterProps> = ({ filter, onFilterChange }) => {
  const filterOptions = [
    { value: 'all', label: 'Todos' },
    { value: 'pending', label: 'Pendientes' },
    { value: 'shipped', label: 'Enviados' },
    { value: 'delivered', label: 'Entregados' }
  ] as const;

  return (
    <div className="filter-section">
      <h3>Filtrar por estado:</h3>
      <div className="filter-buttons">
        {filterOptions.map((option) => (
          <button
            key={option.value}
            className={`filter-btn ${filter === option.value ? 'active' : ''}`}
            onClick={() => onFilterChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default OrderFilter;
