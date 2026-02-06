/**
 * Custom hook for cart management
 */

import { useRecoilState, useRecoilValue } from 'recoil';
import { cartState, cartTotalSelector, cartItemsCountSelector, cartHelpers } from '@atoms/cartState/cartState';
import { CartItem, Product } from '@/types/types';

export function useCart() {
  const [cart, setCart] = useRecoilState(cartState);
  const total = useRecoilValue(cartTotalSelector);
  const itemsCount = useRecoilValue(cartItemsCountSelector);

  const addToCart = (product: Product, quantity: number = 1) => {
    const newItem: CartItem = {
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity,
      stock: product.stock,
    };

    setCart(currentCart => cartHelpers.addItem(currentCart, newItem));
  };

  const removeFromCart = (productId: string) => {
    setCart(currentCart => cartHelpers.removeItem(currentCart, productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setCart(currentCart => cartHelpers.updateQuantity(currentCart, productId, quantity));
  };

  const clearCart = () => {
    setCart(cartHelpers.clearCart());
  };

  const isInCart = (productId: string) => {
    return cart.some(item => item.productId === productId);
  };

  const getCartItem = (productId: string) => {
    return cart.find(item => item.productId === productId);
  };

  const incrementQuantity = (productId: string) => {
    const item = getCartItem(productId);
    if (item && item.quantity < item.stock) {
      updateQuantity(productId, item.quantity + 1);
    }
  };

  const decrementQuantity = (productId: string) => {
    const item = getCartItem(productId);
    if (item && item.quantity > 1) {
      updateQuantity(productId, item.quantity - 1);
    }
  };

  return {
    cart,
    total,
    itemsCount,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    getCartItem,
    incrementQuantity,
    decrementQuantity,
  };
}
