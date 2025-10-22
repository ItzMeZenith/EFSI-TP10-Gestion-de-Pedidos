# MailAméricas - Sistema de Gestión de Pedidos

Este es un sistema web desarrollado en React + Vite con TypeScript para la gestión de pedidos de tiendas online de MailAméricas.

## Características

### Funcionalidades Principales
- **Dashboard**: Vista principal que muestra la lista de pedidos, filtros y estadísticas
- **Gestión de Pedidos**: Visualización completa de información de pedidos
- **Filtros**: Filtrado por estado (pendiente, enviado, entregado)
- **Estadísticas**: Contadores de pedidos totales y por estado
- **Formulario**: Agregar nuevos pedidos con validaciones

### Componentes Implementados

#### OrderItem
- Muestra información completa de un pedido
- ID, cliente, fecha, estado
- Lista de productos con nombre, cantidad y precio
- Cálculo automático del total

#### OrderList
- Renderiza lista de pedidos
- Manejo de estado vacío
- Integración con filtros

#### OrderFilter
- Filtros por estado: Todos, Pendientes, Enviados, Entregados
- Interfaz intuitiva con botones

#### OrderStats
- Estadísticas generales del sistema
- Contadores por estado
- Diseño en grid responsivo

#### OrderForm
- Formulario para agregar nuevos pedidos
- Validaciones completas con TypeScript
- Gestión dinámica de productos
- Validaciones de negocio

## Validaciones TypeScript

### OrderItem
- `id`: number, requerido
- `customer`: string, requerido (mínimo 3 caracteres)
- `items`: array de objetos con:
  - `productId`: number, requerido
  - `name`: string, requerido
  - `quantity`: number, mayor a 0
  - `price`: number, requerido
- `status`: 'pending' | 'shipped' | 'delivered', default: 'pending'
- `date`: Date, default: new Date()

### OrderList
- `orders`: array de pedidos, requerido

### OrderFilter
- `filter`: 'pending' | 'shipped' | 'delivered' | 'all'
- `onFilterChange`: función callback

### OrderStats
- `total`, `pending`, `shipped`, `delivered`: number, requeridos

## Tecnologías Utilizadas

- **React 18**: Framework principal
- **TypeScript**: Tipado estático y validaciones
- **Vite**: Herramienta de construcción
- **CSS3**: Estilos responsivos y modernos

## Instalación y Uso

1. Instalar dependencias:
```bash
npm install
```

2. Ejecutar en modo desarrollo:
```bash
npm run dev
```

3. Construir para producción:
```bash
npm run build
```

## Estructura del Proyecto

```
src/
├── components/
│   ├── Dashboard.tsx      # Componente principal
│   ├── OrderItem.tsx      # Item individual de pedido
│   ├── OrderList.tsx      # Lista de pedidos
│   ├── OrderFilter.tsx    # Filtros por estado
│   ├── OrderStats.tsx     # Estadísticas
│   └── OrderForm.tsx      # Formulario de nuevos pedidos
├── data/
│   └── sampleOrders.ts    # Datos de ejemplo
├── types.ts               # Definiciones de tipos
├── App.tsx                # Componente raíz
├── main.tsx              # Punto de entrada
└── index.css             # Estilos globales
```

## Datos de Ejemplo

El sistema incluye 6 pedidos de ejemplo con diferentes estados y productos para demostrar todas las funcionalidades.

## Características de UI/UX

- Diseño responsivo para móviles y desktop
- Colores diferenciados por estado de pedido
- Animaciones suaves en hover
- Formularios intuitivos con validación en tiempo real
- Estadísticas visuales claras
- Interfaz moderna y profesional
