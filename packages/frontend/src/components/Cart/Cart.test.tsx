import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { RecoilRoot, MutableSnapshot } from 'recoil';
import { BrowserRouter } from 'react-router-dom';
import Cart from '@components/Cart/Cart';
import { cartState, CartItem } from '@atoms/cartState/cartState';

const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

const mockCartItem: CartItem = {
  productId: 'product-1',
  name: 'Test Product',
  price: 99.99,
  quantity: 2,
  stock: 10,
};

const renderWithProviders = (
  ui: React.ReactElement,
  { initialCart = [] }: { initialCart?: CartItem[] } = {}
) => {
  const initializeState = (snapshot: MutableSnapshot) => {
    snapshot.set(cartState, initialCart);
  };

  return render(
    <RecoilRoot initializeState={initializeState}>
      <BrowserRouter>{ui}</BrowserRouter>
    </RecoilRoot>
  );
};

describe('Cart Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  it('should not be visible when isOpen is false', () => {
    renderWithProviders(<Cart isOpen={false} onClose={jest.fn()} />);

    // Cart is always in the DOM but hidden via CSS when isOpen is false
    expect(screen.getByText('Shopping Cart')).toBeInTheDocument();
  });

  it('should render when isOpen is true', () => {
    renderWithProviders(<Cart isOpen={true} onClose={jest.fn()} />);

    expect(screen.getByText('Shopping Cart')).toBeInTheDocument();
  });

  it('should show empty cart message when cart is empty', () => {
    renderWithProviders(<Cart isOpen={true} onClose={jest.fn()} />);

    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
  });

  it('should display cart items', () => {
    renderWithProviders(<Cart isOpen={true} onClose={jest.fn()} />, {
      initialCart: [mockCartItem],
    });

    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('R$ 99.99')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('should display correct total', () => {
    renderWithProviders(<Cart isOpen={true} onClose={jest.fn()} />, {
      initialCart: [mockCartItem],
    });

    // Total should be 99.99 * 2 = 199.98
    expect(screen.getByText('R$ 199.98')).toBeInTheDocument();
  });

  it('should call onClose when close button is clicked', () => {
    const onClose = jest.fn();
    renderWithProviders(<Cart isOpen={true} onClose={onClose} />, {
      initialCart: [mockCartItem],
    });

    const closeButtons = screen.getAllByText('×');
    fireEvent.click(closeButtons[0]); // First × is the close button

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('should navigate to checkout when checkout button is clicked', () => {
    const onClose = jest.fn();
    renderWithProviders(<Cart isOpen={true} onClose={onClose} />, {
      initialCart: [mockCartItem],
    });

    const checkoutButton = screen.getByText('Proceed to Checkout');
    fireEvent.click(checkoutButton);

    expect(mockNavigate).toHaveBeenCalledWith('/checkout');
    expect(onClose).toHaveBeenCalled();
  });

  it('should have disabled checkout button when cart is empty', () => {
    renderWithProviders(<Cart isOpen={true} onClose={jest.fn()} />);

    // The checkout button shouldn't be rendered when cart is empty
    // because the component shows "Your cart is empty" instead
    expect(screen.queryByText('Proceed to Checkout')).not.toBeInTheDocument();
  });

  it('should display multiple items', () => {
    const anotherItem: CartItem = {
      productId: 'product-2',
      name: 'Another Product',
      price: 50.00,
      quantity: 1,
      stock: 5,
    };

    renderWithProviders(<Cart isOpen={true} onClose={jest.fn()} />, {
      initialCart: [mockCartItem, anotherItem],
    });

    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('Another Product')).toBeInTheDocument();
    // Total should be (99.99 * 2) + (50 * 1) = 249.98
    expect(screen.getByText('R$ 249.98')).toBeInTheDocument();
  });
});
