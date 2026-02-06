import styled from 'styled-components';

export const CartContainer = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  right: 20px;
  bottom: 80px;
  width: 350px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  padding: 1.5rem;
  z-index: 1000;
  max-height: 500px;
  overflow-y: auto;
  opacity: ${props => props.$isOpen ? 1 : 0};
  visibility: ${props => props.$isOpen ? 'visible' : 'hidden'};
  transform: ${props => props.$isOpen ? 'translateY(0)' : 'translateY(10px)'};
  transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s;
`;

export const CartTitle = styled.h3`
  color: #133A70;
  margin-bottom: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const CartItemStyled = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.8rem;
  border-bottom: 1px solid #eee;

  &:last-child {
    border-bottom: none;
  }
`;

export const ItemInfo = styled.div`
  flex: 1;
`;

export const ItemName = styled.div`
  font-weight: 500;
  color: #333;
  margin-bottom: 0.3rem;
`;

export const ItemPrice = styled.div`
  color: #00D69D;
  font-size: 0.9rem;
`;

export const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const QuantityButton = styled.button`
  width: 28px;
  height: 28px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;

  &:hover {
    background: #00D69D;
    color: white;
    border-color: #00D69D;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const Quantity = styled.span`
  min-width: 30px;
  text-align: center;
  font-weight: 500;
`;

export const RemoveButton = styled.button`
  background: transparent;
  color: #ff4444;
  border: none;
  padding: 0.25rem;
  cursor: pointer;
  font-size: 1.2rem;
  font-weight: bold;
  line-height: 1;
  transition: color 0.2s;

  &:hover {
    color: #cc0000;
  }
`;

export const CartFooter = styled.div`
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 2px solid #eee;
`;

export const Total = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 1.2rem;
  font-weight: bold;
  color: #133A70;

  span:last-child {
    color: #00D69D;
  }
`;

export const CheckoutButton = styled.button`
  width: 100%;
  padding: 1rem;
  background: #00D69D;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #00b589;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

export const EmptyCart = styled.div`
  text-align: center;
  color: #999;
  padding: 2rem 0;
`;

export const CloseButton = styled.button`
  background: transparent;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #999;
  transition: color 0.2s;

  &:hover {
    color: #333;
  }
`;
