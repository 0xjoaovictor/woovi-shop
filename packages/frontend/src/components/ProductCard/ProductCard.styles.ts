import styled from 'styled-components';

export const Card = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
`;

export const ProductImage = styled.div`
  width: 100%;
  height: 200px;
  background: linear-gradient(135deg, #00D69D 0%, #133A70 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
  font-weight: bold;
  margin-bottom: 1rem;
  cursor: pointer;
`;

export const ProductName = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
  color: #133A70;
  cursor: pointer;
`;

export const ProductDescription = styled.p`
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 1rem;
  line-height: 1.5;
  height: 3em;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const ProductPrice = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: #00D69D;
  margin-bottom: 0.5rem;
`;

export const ProductStock = styled.div<{ inStock: boolean }>`
  font-size: 0.9rem;
  color: ${props => props.inStock ? '#00D69D' : '#ff4444'};
`;

export const Button = styled.button`
  background: #00D69D;
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  width: 100%;
  margin-top: 1rem;
  transition: background 0.2s;

  &:hover {
    background: #00b589;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;
