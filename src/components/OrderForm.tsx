import React, { useState } from 'react';
import { OrderFormProps, OrderFormData, ProductFormData, OrderStatus } from '../types';

const OrderForm: React.FC<OrderFormProps> = ({ onOrderSubmit }) => {
  const [formData, setFormData] = useState<OrderFormData>({
    customer: '',
    status: 'pending',
    items: []
  });

  const [productData, setProductData] = useState<ProductFormData>({
    productId: 0,
    name: '',
    quantity: 1,
    price: 0
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateCustomer = (customer: string): string => {
    if (!customer || customer.trim().length < 3) {
      return 'El nombre del cliente debe tener al menos 3 caracteres';
    }
    return '';
  };

  const validateProduct = (product: ProductFormData): string => {
    if (!product.name || product.name.trim().length === 0) {
      return 'El nombre del producto es requerido';
    }
    if (product.quantity <= 0) {
      return 'La cantidad debe ser mayor a 0';
    }
    if (product.price <= 0) {
      return 'El precio debe ser mayor a 0';
    }
    if (product.productId <= 0) {
      return 'El ID del producto debe ser mayor a 0';
    }
    return '';
  };

  const handleCustomerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const customer = e.target.value;
    setFormData(prev => ({ ...prev, customer }));
    
    const error = validateCustomer(customer);
    setErrors(prev => ({ ...prev, customer: error }));
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, status: e.target.value as OrderStatus }));
  };

  const handleProductChange = (field: keyof ProductFormData, value: string | number) => {
    setProductData(prev => ({ ...prev, [field]: value }));
  };

  const addProduct = () => {
    const error = validateProduct(productData);
    if (error) {
      setErrors(prev => ({ ...prev, product: error }));
      return;
    }

    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { ...productData }]
    }));

    setProductData({
      productId: 0,
      name: '',
      quantity: 1,
      price: 0
    });

    setErrors(prev => ({ ...prev, product: '' }));
  };

  const removeProduct = (index: number) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const customerError = validateCustomer(formData.customer);
    if (customerError) {
      setErrors(prev => ({ ...prev, customer: customerError }));
      return;
    }

    if (formData.items.length === 0) {
      setErrors(prev => ({ ...prev, items: 'Debe agregar al menos un producto' }));
      return;
    }

    const newOrder = {
      ...formData,
      date: new Date()
    };

    onOrderSubmit(newOrder);
    
    // Reset form
    setFormData({
      customer: '',
      status: 'pending',
      items: []
    });
    setProductData({
      productId: 0,
      name: '',
      quantity: 1,
      price: 0
    });
    setErrors({});
  };

  return (
    <div className="form-section">
      <h3>Agregar Nuevo Pedido</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="customer">Cliente:</label>
          <input
            type="text"
            id="customer"
            value={formData.customer}
            onChange={handleCustomerChange}
            placeholder="Nombre del cliente"
          />
          {errors.customer && <div className="error-message">{errors.customer}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="status">Estado:</label>
          <select
            id="status"
            value={formData.status}
            onChange={handleStatusChange}
          >
            <option value="pending">Pendiente</option>
            <option value="shipped">Enviado</option>
            <option value="delivered">Entregado</option>
          </select>
        </div>

        <div className="product-form">
          <h4>Agregar Producto:</h4>
          <div className="product-form-row">
            <div className="form-group">
              <label htmlFor="productName">Nombre del Producto:</label>
              <input
                type="text"
                id="productName"
                value={productData.name}
                onChange={(e) => handleProductChange('name', e.target.value)}
                placeholder="Nombre del producto"
              />
            </div>
            <div className="form-group">
              <label htmlFor="productId">ID del Producto:</label>
              <input
                type="number"
                id="productId"
                value={productData.productId}
                onChange={(e) => handleProductChange('productId', parseInt(e.target.value) || 0)}
                placeholder="ID"
              />
            </div>
            <div className="form-group">
              <label htmlFor="quantity">Cantidad:</label>
              <input
                type="number"
                id="quantity"
                value={productData.quantity}
                onChange={(e) => handleProductChange('quantity', parseInt(e.target.value) || 1)}
                min="1"
              />
            </div>
            <div className="form-group">
              <label htmlFor="price">Precio:</label>
              <input
                type="number"
                id="price"
                value={productData.price}
                onChange={(e) => handleProductChange('price', parseFloat(e.target.value) || 0)}
                step="0.01"
                min="0"
              />
            </div>
            <button type="button" className="btn-secondary" onClick={addProduct}>
              Agregar Producto
            </button>
          </div>
          {errors.product && <div className="error-message">{errors.product}</div>}
        </div>

        {formData.items.length > 0 && (
          <div className="form-group">
            <h4>Productos Agregados:</h4>
            {formData.items.map((item, index) => (
              <div key={index} className="product-item">
                <div className="product-name">{item.name}</div>
                <div className="product-quantity">Cantidad: {item.quantity}</div>
                <div className="product-price">${item.price.toFixed(2)}</div>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => removeProduct(index)}
                >
                  Eliminar
                </button>
              </div>
            ))}
          </div>
        )}

        {errors.items && <div className="error-message">{errors.items}</div>}

        <button type="submit" className="btn-primary">
          Crear Pedido
        </button>
      </form>
    </div>
  );
};

export default OrderForm;
