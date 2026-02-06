import { renderHook, act } from '@testing-library/react';
import { RecoilRoot } from 'recoil';
import { useCart } from '@hooks/useCart/useCart';
import { Product } from '@/types/types';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <RecoilRoot>{children}</RecoilRoot>
);

const mockProduct: Product = {
  _id: 'product-1',
  id: 'product-1',
  name: 'Test Product',
  description: 'Test description',
  price: 99.99,
  imageUrl: 'https://example.com/image.jpg',
  stock: 10,
  category: 'test',
  isActive: true,
  inStock: true,
  slug: 'test-product',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

describe('useCart hook', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should start with an empty cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    expect(result.current.cart).toEqual([]);
    expect(result.current.total).toBe(0);
    expect(result.current.itemsCount).toBe(0);
  });

  it('should add a product to the cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(mockProduct);
    });

    expect(result.current.cart).toHaveLength(1);
    expect(result.current.cart[0].productId).toBe('product-1');
    expect(result.current.cart[0].quantity).toBe(1);
    expect(result.current.itemsCount).toBe(1);
  });

  it('should add a product with custom quantity', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(mockProduct, 3);
    });

    expect(result.current.cart[0].quantity).toBe(3);
    expect(result.current.itemsCount).toBe(3);
  });

  it('should calculate total correctly', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(mockProduct, 2);
    });

    expect(result.current.total).toBe(199.98); // 99.99 * 2
  });

  it('should remove a product from the cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(mockProduct);
    });

    expect(result.current.cart).toHaveLength(1);

    act(() => {
      result.current.removeFromCart('product-1');
    });

    expect(result.current.cart).toHaveLength(0);
  });

  it('should update product quantity', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(mockProduct);
    });

    act(() => {
      result.current.updateQuantity('product-1', 5);
    });

    expect(result.current.cart[0].quantity).toBe(5);
  });

  it('should clear the cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(mockProduct);
      result.current.addToCart({ ...mockProduct, _id: 'product-2', id: 'product-2' });
    });

    expect(result.current.cart).toHaveLength(2);

    act(() => {
      result.current.clearCart();
    });

    expect(result.current.cart).toHaveLength(0);
  });

  it('should check if product is in cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    expect(result.current.isInCart('product-1')).toBe(false);

    act(() => {
      result.current.addToCart(mockProduct);
    });

    expect(result.current.isInCart('product-1')).toBe(true);
  });

  it('should get cart item by product id', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(mockProduct, 3);
    });

    const item = result.current.getCartItem('product-1');
    expect(item).toBeDefined();
    expect(item?.quantity).toBe(3);
  });

  it('should increment quantity', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(mockProduct);
    });

    act(() => {
      result.current.incrementQuantity('product-1');
    });

    expect(result.current.cart[0].quantity).toBe(2);
  });

  it('should not increment beyond stock', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart({ ...mockProduct, stock: 2 }, 2);
    });

    act(() => {
      result.current.incrementQuantity('product-1');
    });

    expect(result.current.cart[0].quantity).toBe(2); // stock limit
  });

  it('should decrement quantity', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(mockProduct, 3);
    });

    act(() => {
      result.current.decrementQuantity('product-1');
    });

    expect(result.current.cart[0].quantity).toBe(2);
  });

  it('should not decrement below 1', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(mockProduct);
    });

    act(() => {
      result.current.decrementQuantity('product-1');
    });

    expect(result.current.cart[0].quantity).toBe(1);
  });
});
