import styled from 'styled-components';

export const Container = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

export const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

export const LoadMoreButton = styled.button`
  background: #00D69D;
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  max-width: 300px;
  margin: 2rem auto;
  display: block;
  transition: background 0.2s;

  &:hover {
    background: #00b589;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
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

