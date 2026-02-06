import { atom, selector } from 'recoil';

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  stock: number;
}

// Load cart from localStorage on initialization
const loadCartFromStorage = (): CartItem[] => {
  try {
    const saved = localStorage.getItem('woovi-shop-cart');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

// Cart state with localStorage persistence
export const cartState = atom<CartItem[]>({
  key: 'cartState',
  default: loadCartFromStorage(),
  effects: [
    ({ onSet }) => {
      onSet((newCart) => {
        localStorage.setItem('woovi-shop-cart', JSON.stringify(newCart));
      });
    },
  ],
});

// Selectors for cart calculations
export const cartItemsCountSelector = selector({
  key: 'cartItemsCount',
  get: ({ get }) => {
    const cart = get(cartState);
    return cart.reduce((total, item) => total + item.quantity, 0);
  },
});

export const cartTotalSelector = selector({
  key: 'cartTotal',
  get: ({ get }) => {
    const cart = get(cartState);
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  },
});

// Helper functions for cart operations
export const cartHelpers = {
  addItem: (cart: CartItem[], newItem: CartItem): CartItem[] => {
    const existingItem = cart.find(item => item.productId === newItem.productId);

    if (existingItem) {
      return cart.map(item =>
        item.productId === newItem.productId
          ? { ...item, quantity: Math.min(item.quantity + newItem.quantity, item.stock) }
          : item
      );
    }

    return [...cart, newItem];
  },

  removeItem: (cart: CartItem[], productId: string): CartItem[] => {
    return cart.filter(item => item.productId !== productId);
  },

  updateQuantity: (cart: CartItem[], productId: string, quantity: number): CartItem[] => {
    if (quantity <= 0) {
      return cartHelpers.removeItem(cart, productId);
    }

    return cart.map(item =>
      item.productId === productId
        ? { ...item, quantity: Math.min(quantity, item.stock) }
        : item
    );
  },

  clearCart: (): CartItem[] => [],
};
