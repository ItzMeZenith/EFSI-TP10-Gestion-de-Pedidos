import { Order } from './types';

export const sampleOrders: Order[] = [
  {
    id: 1,
    customer: 'María González',
    date: new Date('2024-01-15T10:30:00'),
    status: 'delivered',
    items: [
      {
        productId: 101,
        name: 'Camiseta de Algodón',
        quantity: 2,
        price: 25.99
      },
      {
        productId: 102,
        name: 'Pantalón Jeans',
        quantity: 1,
        price: 45.50
      }
    ]
  },
  {
    id: 2,
    customer: 'Carlos Rodríguez',
    date: new Date('2024-01-16T14:20:00'),
    status: 'shipped',
    items: [
      {
        productId: 103,
        name: 'Zapatillas Deportivas',
        quantity: 1,
        price: 89.99
      },
      {
        productId: 104,
        name: 'Calcetines Pack x3',
        quantity: 3,
        price: 12.99
      }
    ]
  },
  {
    id: 3,
    customer: 'Ana Martínez',
    date: new Date('2024-01-17T09:15:00'),
    status: 'pending',
    items: [
      {
        productId: 105,
        name: 'Bolso de Cuero',
        quantity: 1,
        price: 75.00
      },
      {
        productId: 106,
        name: 'Cinturón',
        quantity: 2,
        price: 18.50
      },
      {
        productId: 107,
        name: 'Gorra',
        quantity: 1,
        price: 22.99
      }
    ]
  },
  {
    id: 4,
    customer: 'Luis Fernández',
    date: new Date('2024-01-18T16:45:00'),
    status: 'delivered',
    items: [
      {
        productId: 108,
        name: 'Chaqueta de Invierno',
        quantity: 1,
        price: 120.00
      }
    ]
  },
  {
    id: 5,
    customer: 'Sofia Herrera',
    date: new Date('2024-01-19T11:30:00'),
    status: 'pending',
    items: [
      {
        productId: 109,
        name: 'Vestido de Verano',
        quantity: 1,
        price: 55.99
      },
      {
        productId: 110,
        name: 'Sandalias',
        quantity: 1,
        price: 35.00
      }
    ]
  },
  {
    id: 6,
    customer: 'Roberto Silva',
    date: new Date('2024-01-20T13:10:00'),
    status: 'shipped',
    items: [
      {
        productId: 111,
        name: 'Reloj Inteligente',
        quantity: 1,
        price: 199.99
      },
      {
        productId: 112,
        name: 'Cargador USB',
        quantity: 2,
        price: 15.99
      }
    ]
  }
];
