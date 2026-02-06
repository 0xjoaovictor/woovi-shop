import styled from 'styled-components';

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const Section = styled.div`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

export const Title = styled.h2`
  color: #133A70;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
`;

export const OrderItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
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

export const ItemQuantity = styled.div`
  color: #666;
  font-size: 0.9rem;
`;

export const ItemPrice = styled.div`
  color: #00D69D;
  font-weight: bold;
`;

export const TotalSection = styled.div`
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 2px solid #eee;
`;

export const TotalRow = styled.div<{ final?: boolean }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
  font-size: ${props => props.final ? '1.4rem' : '1rem'};
  font-weight: ${props => props.final ? 'bold' : 'normal'};
  color: ${props => props.final ? '#133A70' : '#666'};

  span:last-child {
    color: ${props => props.final ? '#00D69D' : '#333'};
  }
`;

export const Button = styled.button<{ secondary?: boolean }>`
  width: 100%;
  padding: 1rem;
  background: ${props => props.secondary ? '#f0f0f0' : '#00D69D'};
  color: ${props => props.secondary ? '#333' : 'white'};
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s;
  margin-top: ${props => props.secondary ? '0.5rem' : '1.5rem'};

  &:hover {
    background: ${props => props.secondary ? '#e0e0e0' : '#00b589'};
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

export const QRSection = styled.div`
  text-align: center;
  padding: 2rem;
  background: #f8f9fa;
  border-radius: 12px;
  margin-top: 1.5rem;
`;

export const QRCode = styled.div`
  width: 250px;
  height: 250px;
  margin: 1.5rem auto;
  background: white;
  border: 2px solid #00D69D;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  color: #666;
`;

export const PixKey = styled.div`
  background: white;
  border: 2px dashed #00D69D;
  border-radius: 8px;
  padding: 1rem;
  margin: 1rem 0;
  word-break: break-all;
  font-family: monospace;
  font-size: 0.9rem;
  color: #333;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #f0fdf9;
  }
`;

export const Instructions = styled.div`
  margin-top: 1.5rem;
  padding: 1rem;
  background: #e8f5e9;
  border-radius: 8px;
  text-align: left;

  h4 {
    color: #2e7d32;
    margin-bottom: 0.5rem;
  }

  ol {
    margin: 0.5rem 0;
    padding-left: 1.5rem;
    color: #666;

    li {
      margin: 0.5rem 0;
    }
  }
`;

export const Alert = styled.div<{ type?: string }>`
  padding: 1rem;
  margin-bottom: 1rem;
  border-radius: 8px;
  background: ${props => props.type === 'success' ? '#d4edda' : '#f8d7da'};
  color: ${props => props.type === 'success' ? '#155724' : '#721c24'};
`;

export const EmptyCart = styled.div`
  text-align: center;
  padding: 3rem;
  color: #999;

  button {
    margin-top: 1rem;
  }
`;

export const GuestForm = styled.div`
  background: #f8f9fa;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
`;

export const GuestFormTitle = styled.h3`
  color: #133A70;
  margin-bottom: 1rem;
  font-size: 1.1rem;
`;

export const FormGrid = styled.div`
  display: grid;
  gap: 1rem;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`;

export const Label = styled.label`
  color: #666;
  font-size: 0.9rem;
  font-weight: 500;
`;

export const Input = styled.input`
  padding: 0.8rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: #00D69D;
  }
`;

export const PaymentStatusBanner = styled.div<{ status: string }>`
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  text-align: center;
  font-weight: 600;
  background: ${(props) => {
    switch (props.status) {
      case 'PAID':
        return '#d4edda';
      case 'EXPIRED':
        return '#f8d7da';
      default:
        return '#fff3cd';
    }
  }};
  color: ${(props) => {
    switch (props.status) {
      case 'PAID':
        return '#155724';
      case 'EXPIRED':
        return '#721c24';
      default:
        return '#856404';
    }
  }};
`;

export const GuestFormNote = styled.div`
  margin-top: 1rem;
  font-size: 0.85rem;
  color: #666;
  text-align: center;
`;

export const GuestFormLoginLink = styled.div`
  margin-top: 0.5rem;
  font-size: 0.85rem;
  color: #666;
  text-align: center;

  a {
    color: #00D69D;
  }
`;

export const PixCopyHint = styled.div`
  font-size: 0.8rem;
  margin-top: 0.5rem;
  color: #00D69D;
`;

export const QRDemoContent = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

export const QRDemoLabel = styled.div`
  font-size: 0.8rem;
  margin-top: 0.5rem;
`;

export const PaymentInfoCard = styled.div`
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
`;

export const PaymentInfoTitle = styled.h4`
  color: #00D69D;
  margin-bottom: 1rem;
`;

export const ExpirationCard = styled.div`
  margin-top: 1.5rem;
  padding: 1rem;
  background: #fff3cd;
  border-radius: 8px;
`;

export const ExpirationTitle = styled.h4`
  color: #856404;
  margin-bottom: 0.5rem;
`;

export const ExpirationText = styled.p`
  color: #856404;
  font-size: 0.9rem;
`;
