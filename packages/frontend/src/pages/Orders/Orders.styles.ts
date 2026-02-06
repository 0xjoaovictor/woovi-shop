import styled from 'styled-components';

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

export const Title = styled.h1`
  color: #133A70;
  margin-bottom: 2rem;
`;

export const OrdersGrid = styled.div`
  display: grid;
  gap: 1.5rem;
`;

export const OrderCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: all 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  }
`;

export const OrderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #f5f5f5;
`;

export const OrderInfo = styled.div``;

export const OrderNumber = styled.h3`
  color: #133A70;
  font-size: 1.1rem;
  margin-bottom: 0.3rem;
`;

export const OrderDate = styled.div`
  color: #666;
  font-size: 0.9rem;
`;

export const OrderStatusBadge = styled.div<{ status: string }>`
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
  background: ${props => {
    switch (props.status) {
      case 'COMPLETED':
        return '#d4edda';
      case 'PAID':
        return '#d1ecf1';
      case 'PENDING':
        return '#fff3cd';
      case 'CANCELLED':
        return '#f8d7da';
      default:
        return '#e9ecef';
    }
  }};
  color: ${props => {
    switch (props.status) {
      case 'COMPLETED':
        return '#155724';
      case 'PAID':
        return '#0c5460';
      case 'PENDING':
        return '#856404';
      case 'CANCELLED':
        return '#721c24';
      default:
        return '#495057';
    }
  }};
`;

export const OrderItems = styled.div`
  margin: 1rem 0;
`;

export const ItemRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  color: #555;

  &:not(:last-child) {
    border-bottom: 1px solid #f0f0f0;
  }
`;

export const ItemName = styled.div`
  flex: 1;
`;

export const ItemQuantity = styled.div`
  margin: 0 1rem;
  color: #999;
`;

export const ItemPrice = styled.div`
  color: #00D69D;
  font-weight: 600;
`;

export const OrderFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 2px solid #f5f5f5;
`;

export const TotalAmount = styled.div`
  font-size: 1.2rem;
  color: #133A70;
  font-weight: bold;

  span {
    color: #00D69D;
  }
`;

export const ViewButton = styled.button`
  padding: 0.6rem 1.5rem;
  background: #00D69D;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #00b589;
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

export const EmptyIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
`;

export const EmptyTitle = styled.h2`
  color: #133A70;
  margin-bottom: 0.5rem;
`;

export const EmptyText = styled.p`
  color: #666;
  margin-bottom: 1.5rem;
`;

export const ShopButton = styled.button`
  padding: 0.8rem 2rem;
  background: #00D69D;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #00b589;
  }
`;

export const LoadingState = styled.div`
  text-align: center;
  padding: 4rem;
  color: #666;
`;

export const PaymentInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: #666;
`;
