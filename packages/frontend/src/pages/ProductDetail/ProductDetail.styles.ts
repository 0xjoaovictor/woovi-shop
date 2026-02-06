import styled from 'styled-components';

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

export const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.2rem;
  background: white;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  color: #666;
  font-weight: 500;
  cursor: pointer;
  margin-bottom: 2rem;
  transition: all 0.2s;

  &:hover {
    border-color: #00D69D;
    color: #00D69D;
  }
`;

export const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  align-items: stretch;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ProductImage = styled.div`
  width: 100%;
  min-height: 400px;
  height: 100%;
  background: linear-gradient(135deg, #00D69D 0%, #133A70 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 3rem;
  font-weight: bold;
`;

export const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  min-height: 0;
  overflow: visible;
`;

export const Category = styled.div`
  display: inline-block;
  padding: 0.4rem 1rem;
  background: #e8f5f0;
  color: #00D69D;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
  width: fit-content;
`;

export const ProductName = styled.h1`
  color: #133A70;
  font-size: 2rem;
  margin: 0;
`;

export const ProductDescription = styled.p`
  color: #666;
  line-height: 1.6;
  font-size: 1.05rem;
`;

export const PriceSection = styled.div`
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 12px;
`;

export const Price = styled.div`
  font-size: 2.5rem;
  color: #00D69D;
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

export const PriceLabel = styled.div`
  color: #999;
  font-size: 0.9rem;
`;

export const StockInfo = styled.div<{ inStock?: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
  background: ${props => props.inStock ? '#e8f5e9' : '#ffebee'};
  border-radius: 8px;
  color: ${props => props.inStock ? '#2e7d32' : '#c62828'};
  font-weight: 500;
`;

export const PurchaseSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const QuantitySelector = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const QuantityLabel = styled.label`
  color: #333;
  font-weight: 500;
`;

export const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
`;

export const QuantityButton = styled.button`
  width: 40px;
  height: 40px;
  border: none;
  background: white;
  color: #666;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #00D69D;
    color: white;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const QuantityInput = styled.input`
  width: 60px;
  height: 40px;
  border: none;
  text-align: center;
  font-size: 1.1rem;
  font-weight: 600;

  &:focus {
    outline: none;
  }
`;

export const ButtonGroup = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
`;

export const Button = styled.button`
  padding: 1rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  border: 2px solid transparent;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const AddToCartButton = styled(Button)`
  background: #00D69D;
  color: white;
  width: 100%;

  &:hover:not(:disabled) {
    background: #00b589;
  }
`;

export const BuyNowButton = styled(Button)`
  background: #133A70;
  color: white;
  width: 100%;

  &:hover:not(:disabled) {
    background: #0e2850;
  }
`;

export const WishlistButton = styled(Button)`
  background: white;
  color: #666;
  border-color: #e0e0e0;

  &:hover:not(:disabled) {
    border-color: #00D69D;
    color: #00D69D;
  }
`;

export const SpecsSection = styled.div`
  margin-top: 3rem;
  padding: 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

export const SpecsTitle = styled.h2`
  color: #133A70;
  margin-bottom: 1.5rem;
`;

export const SpecsList = styled.dl`
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 1rem;
`;

export const SpecLabel = styled.dt`
  color: #666;
  font-weight: 500;
`;

export const SpecValue = styled.dd`
  color: #333;
  margin: 0;
`;

export const SubtotalText = styled.span`
  color: #999;
  font-size: 0.9rem;
`;

export const ErrorState = styled.div`
  text-align: center;
  padding: 4rem;
  color: #c62828;
`;

export const CartButton = styled.button`
  position: fixed;
  right: 20px;
  bottom: 20px;
  background: #00D69D;
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 25px;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  z-index: 999;
  transition: all 0.2s;

  &:hover {
    background: #00b589;
    transform: scale(1.05);
  }
`;

export const CartCount = styled.span`
  background: #133A70;
  color: white;
  border-radius: 12px;
  padding: 0.2rem 0.5rem;
  font-size: 0.9rem;
  font-weight: bold;
`;
