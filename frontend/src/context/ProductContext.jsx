import { createContext, useContext, useMemo, useState } from 'react';

const ProductContext = createContext({ products: [], setProducts: () => {} });

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const value = useMemo(() => ({ products, setProducts }), [products]);
  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}

export function useProductContext() {
  return useContext(ProductContext);
}

export default ProductContext;