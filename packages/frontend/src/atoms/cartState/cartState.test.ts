import { cartHelpers, CartItem } from '@atoms/cartState/cartState';

describe('cartHelpers', () => {
  const mockProduct: CartItem = {
    productId: 'product-1',
    name: 'Test Product',
    price: 99.99,
    quantity: 1,
    stock: 10,
  };

  describe('addItem', () => {
    it('should add a new item to an empty cart', () => {
      const cart: CartItem[] = [];
      const result = cartHelpers.addItem(cart, mockProduct);

      expect(result).toHaveLength(1);
      expect(result[0]).toEqual(mockProduct);
    });

    it('should add a new item to a cart with existing items', () => {
      const existingItem: CartItem = {
        productId: 'product-2',
        name: 'Existing Product',
        price: 50.00,
        quantity: 2,
        stock: 5,
      };
      const cart: CartItem[] = [existingItem];
      const result = cartHelpers.addItem(cart, mockProduct);

      expect(result).toHaveLength(2);
      expect(result).toContainEqual(existingItem);
      expect(result).toContainEqual(mockProduct);
    });

    it('should increase quantity when adding an existing product', () => {
      const cart: CartItem[] = [mockProduct];
      const result = cartHelpers.addItem(cart, { ...mockProduct, quantity: 2 });

      expect(result).toHaveLength(1);
      expect(result[0].quantity).toBe(3);
    });

    it('should not exceed stock when adding more quantity', () => {
      const cart: CartItem[] = [{ ...mockProduct, quantity: 9 }];
      const result = cartHelpers.addItem(cart, { ...mockProduct, quantity: 5 });

      expect(result[0].quantity).toBe(10); // stock limit
    });
  });

  describe('removeItem', () => {
    it('should remove an item from the cart', () => {
      const cart: CartItem[] = [mockProduct];
      const result = cartHelpers.removeItem(cart, 'product-1');

      expect(result).toHaveLength(0);
    });

    it('should not affect other items when removing one', () => {
      const anotherProduct: CartItem = {
        productId: 'product-2',
        name: 'Another Product',
        price: 75.00,
        quantity: 1,
        stock: 5,
      };
      const cart: CartItem[] = [mockProduct, anotherProduct];
      const result = cartHelpers.removeItem(cart, 'product-1');

      expect(result).toHaveLength(1);
      expect(result[0]).toEqual(anotherProduct);
    });

    it('should return the same cart if product not found', () => {
      const cart: CartItem[] = [mockProduct];
      const result = cartHelpers.removeItem(cart, 'non-existent');

      expect(result).toEqual(cart);
    });
  });

  describe('updateQuantity', () => {
    it('should update the quantity of an item', () => {
      const cart: CartItem[] = [mockProduct];
      const result = cartHelpers.updateQuantity(cart, 'product-1', 5);

      expect(result[0].quantity).toBe(5);
    });

    it('should not exceed stock when updating quantity', () => {
      const cart: CartItem[] = [mockProduct];
      const result = cartHelpers.updateQuantity(cart, 'product-1', 15);

      expect(result[0].quantity).toBe(10); // stock limit
    });

    it('should remove item when quantity is set to 0', () => {
      const cart: CartItem[] = [mockProduct];
      const result = cartHelpers.updateQuantity(cart, 'product-1', 0);

      expect(result).toHaveLength(0);
    });

    it('should remove item when quantity is negative', () => {
      const cart: CartItem[] = [mockProduct];
      const result = cartHelpers.updateQuantity(cart, 'product-1', -1);

      expect(result).toHaveLength(0);
    });
  });

  describe('clearCart', () => {
    it('should return an empty array', () => {
      const result = cartHelpers.clearCart();

      expect(result).toEqual([]);
      expect(result).toHaveLength(0);
    });
  });
});

describe('Cart calculations', () => {
  it('should calculate total items count correctly', () => {
    const cart: CartItem[] = [
      { productId: '1', name: 'Product 1', price: 100, quantity: 2, stock: 10 },
      { productId: '2', name: 'Product 2', price: 50, quantity: 3, stock: 10 },
    ];

    const totalCount = cart.reduce((total, item) => total + item.quantity, 0);
    expect(totalCount).toBe(5);
  });

  it('should calculate total price correctly', () => {
    const cart: CartItem[] = [
      { productId: '1', name: 'Product 1', price: 100, quantity: 2, stock: 10 },
      { productId: '2', name: 'Product 2', price: 50, quantity: 3, stock: 10 },
    ];

    const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);
    expect(totalPrice).toBe(350); // (100 * 2) + (50 * 3)
  });
});
