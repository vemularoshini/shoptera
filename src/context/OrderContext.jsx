import { createContext, useContext, useState, useEffect } from 'react';

const OrderContext = createContext();

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    const stored = localStorage.getItem('shoptera_orders');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('shoptera_orders', JSON.stringify(orders));
  }, [orders]);

  const placeOrder = (cartItems, cartTotal, address, transactionId) => {
    const newOrder = {
      id: 'ORD' + Date.now(),
      items: cartItems,
      total: cartTotal,
      address,
      transactionId,
      status: 'Confirmed',
      placedAt: new Date().toISOString(),
      tracking: [
        { step: 'Order Placed', done: true, time: new Date().toISOString() },
        { step: 'Processing', done: false, time: null },
        { step: 'Shipped', done: false, time: null },
        { step: 'Out for Delivery', done: false, time: null },
        { step: 'Delivered', done: false, time: null },
      ],
    };
    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  return (
    <OrderContext.Provider value={{ orders, placeOrder }}>
      {children}
    </OrderContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useOrders() {
  return useContext(OrderContext);
}
