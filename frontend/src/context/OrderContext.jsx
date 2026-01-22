import { createContext, useContext, useMemo, useState } from 'react';

const OrderContext = createContext({ orders: [], setOrders: () => {} });

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const value = useMemo(() => ({ orders, setOrders }), [orders]);
  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrderContext() {
  return useContext(OrderContext);
}

export default OrderContext;