import { useOrderContext } from '../context/OrderContext.jsx';

export default function useOrders() {
  return useOrderContext();
}