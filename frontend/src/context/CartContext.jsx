import React, { createContext, useState, useContext, useEffect } from 'react';
import { api } from '../services/api';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [] });
  const [isLoading, setIsLoading] = useState(false);
  const [cartBump, setCartBump] = useState(false);
  const [toast, setToast] = useState({ message: '', type: 'success', visible: false });

  // Custom Toast helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type, visible: true });
    setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }));
    }, 3000);
  };

  // Fetch cart on load
  const fetchCart = async () => {
    setIsLoading(true);
    try {
      const data = await api.getCart();
      setCart(data);
    } catch (error) {
      console.error('Failed to load cart:', error);
      showToast('Error syncing shopping cart.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Add a product to the cart
  const addToCart = async (productId, quantity = 1) => {
    try {
      const result = await api.addToCart(productId, quantity);
      await fetchCart();
      
      // Trigger navbar icon bump animation
      setCartBump(true);
      setTimeout(() => setCartBump(false), 300);

      showToast(result.message || 'Product added to cart!');
    } catch (error) {
      showToast(error.message || 'Failed to add item to cart.', 'error');
    }
  };

  // Update item quantity in the cart
  const updateQuantity = async (productId, newQty) => {
    try {
      const result = await api.updateCartQuantity(productId, newQty);
      await fetchCart();
      showToast(result.message || 'Cart updated!');
    } catch (error) {
      showToast(error.message || 'Failed to update quantity.', 'error');
    }
  };

  // Remove an item entirely from the cart
  const removeFromCart = async (productId) => {
    try {
      const result = await api.removeFromCart(productId);
      await fetchCart();
      showToast(result.message || 'Product removed from cart.');
    } catch (error) {
      showToast(error.message || 'Failed to remove product from cart.', 'error');
    }
  };

  // Process checkout order
  const checkoutOrder = async (shippingDetails, paymentMethod) => {
    setIsLoading(true);
    try {
      const result = await api.checkout(shippingDetails, paymentMethod);
      // Clean local cart state since backend handles emptying cart
      setCart({ items: [] });
      showToast('Order placed successfully! Thank you.', 'success');
      return result.order;
    } catch (error) {
      showToast(error.message || 'Checkout failed. Please review stock items.', 'error');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Deriving Cart totals dynamically
  const cartItemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{
      cart,
      isLoading,
      cartBump,
      toast,
      cartItemCount,
      cartSubtotal,
      fetchCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      checkoutOrder,
      showToast
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
