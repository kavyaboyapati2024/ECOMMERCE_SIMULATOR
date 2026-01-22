// Cart utility functions for managing cart operations

const getCartKey = () => {
  // Get current user from localStorage
  const userStr = localStorage.getItem('shoppulse-user');
  if (userStr) {
    try {
      const user = JSON.parse(userStr);
      return `shoppulse-cart-${user.email}`; // User-specific cart
    } catch (error) {
      console.error('Error parsing user:', error);
    }
  }
  return null; // No user logged in, no cart
};

export const getCart = () => {
  const cartKey = getCartKey();
  if (!cartKey) return []; // Not logged in, empty cart
  
  try {
    const cart = localStorage.getItem(cartKey);
    return cart ? JSON.parse(cart) : [];
  } catch (error) {
    console.error('Error reading cart:', error);
    return [];
  }
};

export const saveCart = (cart) => {
  const cartKey = getCartKey();
  if (!cartKey) return; // Not logged in, don't save
  
  try {
    localStorage.setItem(cartKey, JSON.stringify(cart));
    window.dispatchEvent(new Event('cart-updated'));
  } catch (error) {
    console.error('Error saving cart:', error);
  }
};

export const addToCart = (product, quantity = 1) => {
  const cartKey = getCartKey();
  if (!cartKey) {
    alert('Please login to add items to cart');
    return false;
  }
  
  const cart = getCart();
  const existingItemIndex = cart.findIndex(item => item.id === product.id);
  
  if (existingItemIndex > -1) {
    // Update quantity of existing item
    cart[existingItemIndex].quantity += quantity;
  } else {
    // Add new item to cart
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      quantity: quantity,
      image: product.image,
      category: product.category,
      inStock: true,
    });
  }
  
  saveCart(cart);
  return true;
};

export const removeFromCart = (productId) => {
  const cart = getCart();
  const updatedCart = cart.filter(item => item.id !== productId);
  saveCart(updatedCart);
  return updatedCart;
};

export const updateCartItemQuantity = (productId, quantity) => {
  if (quantity < 1) return;
  
  const cart = getCart();
  const itemIndex = cart.findIndex(item => item.id === productId);
  
  if (itemIndex > -1) {
    cart[itemIndex].quantity = quantity;
    saveCart(cart);
  }
  
  return cart;
};

export const clearCart = () => {
  saveCart([]);
  return [];
};

export const clearUserCart = (userEmail) => {
  // Clear cart for specific user (used on logout)
  if (userEmail) {
    localStorage.removeItem(`shoppulse-cart-${userEmail}`);
    window.dispatchEvent(new Event('cart-updated'));
  }
};

export const getCartCount = () => {
  const cart = getCart();
  return cart.reduce((sum, item) => sum + item.quantity, 0);
};

export const getCartTotal = () => {
  const cart = getCart();
  return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
};

export const isInCart = (productId) => {
  const cart = getCart();
  return cart.some(item => item.id === productId);
};
