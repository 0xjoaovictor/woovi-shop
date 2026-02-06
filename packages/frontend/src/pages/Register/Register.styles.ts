import styled from 'styled-components';

export const Container = styled.div`
  max-width: 900px;
  margin: 80px auto;
  padding: 2rem;
`;

export const RegisterBox = styled.div`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
`;

export const Logo = styled.h1`
  text-align: center;
  color: #133A70;
  margin-bottom: 0.5rem;
  font-size: 2.5rem;
`;

export const Subtitle = styled.p`
  text-align: center;
  color: #666;
  margin-bottom: 2rem;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const Label = styled.label`
  color: #333;
  font-weight: 500;
  font-size: 0.95rem;
`;

export const Input = styled.input`
  padding: 0.8rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: #00D69D;
  }

  &::placeholder {
    color: #999;
  }
`;

export const Select = styled.select`
  padding: 0.8rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.2s;
  background: white;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #00D69D;
  }
`;

export const Button = styled.button`
  background: #00D69D;
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 8px;
  font-size: 1.1rem;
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

export const Alert = styled.div<{ type: 'error' | 'success' }>`
  padding: 0.8rem 1rem;
  border-radius: 8px;
  background: ${props => props.type === 'error' ? '#ffebee' : '#e8f5e9'};
  color: ${props => props.type === 'error' ? '#c62828' : '#2e7d32'};
  margin-bottom: 1rem;
`;

export const LoginLink = styled.div`
  text-align: center;
  margin-top: 1.5rem;
  color: #666;

  a {
    color: #00D69D;
    text-decoration: none;
    font-weight: 600;

    &:hover {
      text-decoration: underline;
    }
  }
`;

export const PasswordStrength = styled.div`
  display: flex;
  gap: 0.25rem;
  margin-top: 0.5rem;
`;

export const StrengthBar = styled.div<{ active: boolean; color: string }>`
  flex: 1;
  height: 4px;
  border-radius: 2px;
  background: ${props => props.active ? props.color : '#e0e0e0'};
  transition: background 0.3s;
`;

export const PasswordHint = styled.div`
  font-size: 0.85rem;
  color: #666;
  margin-top: 0.5rem;
`;
