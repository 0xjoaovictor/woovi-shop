import React from 'react';
import { useRecoilState, useRecoilValue } from 'recoil';
import { useNavigate } from 'react-router-dom';
import { cartState, cartTotalSelector, cartHelpers } from '@atoms/cartState/cartState';
import {
  CartContainer,
  CartTitle,
  CartItemStyled,
  ItemInfo,
  ItemName,
  ItemPrice,
  QuantityControl,
  QuantityButton,
  Quantity,
  RemoveButton,
  CartFooter,
  Total,
  CheckoutButton,
  EmptyCart,
  CloseButton,
} from './Cart.styles';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [cart, setCart] = useRecoilState(cartState);
  const total = useRecoilValue(cartTotalSelector);

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    setCart((currentCart) =>
      cartHelpers.updateQuantity(currentCart, productId, newQuantity)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((currentCart) => cartHelpers.removeItem(currentCart, productId));
  };

  const handleCheckout = () => {
    navigate('/checkout');
    onClose();
  };

  return (
    <CartContainer $isOpen={isOpen}>
      <CartTitle>
        Shopping Cart
        <CloseButton onClick={onClose}>&times;</CloseButton>
      </CartTitle>

      {cart.length === 0 ? (
        <EmptyCart>Your cart is empty</EmptyCart>
      ) : (
        <>
          {cart.map((item) => (
            <CartItemStyled key={item.productId}>
              <ItemInfo>
                <ItemName>{item.name}</ItemName>
                <ItemPrice>R$ {item.price.toFixed(2)}</ItemPrice>
              </ItemInfo>
              <QuantityControl>
                <QuantityButton
                  onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >
                  -
                </QuantityButton>
                <Quantity>{item.quantity}</Quantity>
                <QuantityButton
                  onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                  disabled={item.quantity >= item.stock}
                >
                  +
                </QuantityButton>
              </QuantityControl>
              <RemoveButton onClick={() => handleRemoveItem(item.productId)}>
                &times;
              </RemoveButton>
            </CartItemStyled>
          ))}

          <CartFooter>
            <Total>
              <span>Total:</span>
              <span>R$ {total.toFixed(2)}</span>
            </Total>
            <CheckoutButton onClick={handleCheckout} disabled={cart.length === 0}>
              Proceed to Checkout
            </CheckoutButton>
          </CartFooter>
        </>
      )}
    </CartContainer>
  );
};

export default Cart;
