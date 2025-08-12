import { useState, useCallback, useMemo } from 'react';
import { Product } from './useProducts';

export interface CartItem {
  product: Product;
  quantity: number;
  notes?: string;
}

export interface CustomerData {
  name: string;
  phone: string;
  address: string;
  paymentMethod: 'dinheiro' | 'cartao' | 'pix';
  deliveryMethod: 'entrega' | 'retirada';
  deliveryDate: string;
  deliveryTime: string;
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [customerData, setCustomerData] = useState<CustomerData>({
    name: '',
    phone: '',
    address: '',
    paymentMethod: 'pix',
    deliveryMethod: 'entrega',
    deliveryDate: '',
    deliveryTime: ''
  });

  const addItem = useCallback((product: Product, quantity: number = 1, notes?: string) => {
    setItems(prev => {
      const existingItemIndex = prev.findIndex(item => item.product.id === product.id);
      
      if (existingItemIndex >= 0) {
        // Se o produto já existe no carrinho, atualiza a quantidade
        const newItems = [...prev];
        newItems[existingItemIndex] = {
          ...newItems[existingItemIndex],
          quantity: newItems[existingItemIndex].quantity + quantity,
          notes: notes || newItems[existingItemIndex].notes
        };
        return newItems;
      } else {
        // Se é um produto novo, adiciona ao carrinho
        return [...prev, { product, quantity, notes }];
      }
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems(prev => prev.filter(item => item.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    
    setItems(prev => 
      prev.map(item => 
        item.product.id === productId 
          ? { ...item, quantity }
          : item
      )
    );
  }, [removeItem]);

  const updateNotes = useCallback((productId: string, notes: string) => {
    setItems(prev => 
      prev.map(item => 
        item.product.id === productId 
          ? { ...item, notes }
          : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(() => {
    return items.reduce((total, item) => total + item.quantity, 0);
  }, [items]);

  const totalPrice = useMemo(() => {
    return items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }, [items]);

  const generateWhatsAppMessage = useCallback(() => {
    if (items.length === 0) return '';

    const orderDetails = items.map(item => {
      const itemTotal = item.product.price * item.quantity;
      return `• ${item.product.name} (${item.quantity}x) - R$ ${itemTotal.toFixed(2).replace('.', ',')}${item.notes ? `\n  Observações: ${item.notes}` : ''}`;
    }).join('\n\n');

    const customerInfo = `
*Dados do Cliente:*
Nome: ${customerData.name}
Telefone: ${customerData.phone}
${customerData.deliveryMethod === 'entrega' ? `Endereço: ${customerData.address}` : 'Retirada no local'}

*Entrega/Retirada:*
Método: ${customerData.deliveryMethod === 'entrega' ? 'Entrega' : 'Retirada no local'}
Data: ${customerData.deliveryDate}
Horário: ${customerData.deliveryTime}

*Pagamento:*
${customerData.paymentMethod === 'dinheiro' ? 'Dinheiro' : customerData.paymentMethod === 'cartao' ? 'Cartão' : 'PIX'}
    `.trim();

    const message = `
*🎂 NOVO PEDIDO - CONFEITARIA*

${orderDetails}

*Total: R$ ${totalPrice.toFixed(2).replace('.', ',')}*

${customerInfo}
    `.trim();

    return encodeURIComponent(message);
  }, [items, customerData, totalPrice]);

  const sendOrderToWhatsApp = useCallback((whatsappNumber: string = '5511999999999') => {
    const message = generateWhatsAppMessage();
    const url = `https://wa.me/${whatsappNumber}?text=${message}`;
    window.open(url, '_blank');
  }, [generateWhatsAppMessage]);

  return {
    items,
    customerData,
    setCustomerData,
    addItem,
    removeItem,
    updateQuantity,
    updateNotes,
    clearCart,
    totalItems,
    totalPrice,
    generateWhatsAppMessage,
    sendOrderToWhatsApp
  };
}