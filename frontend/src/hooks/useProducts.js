import { useProductContext } from '../context/ProductContext.jsx';

export default function useProducts() {
  return useProductContext();
}