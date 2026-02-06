import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  padding: 2rem;
  text-align: center;
`;

export const ErrorCode = styled.h1`
  font-size: 6rem;
  color: ${(props) => props.theme.colors.primary};
  margin-bottom: 0;
  font-weight: bold;
`;

export const Title = styled.h2`
  color: ${(props) => props.theme.colors.secondary};
  font-size: 1.5rem;
  margin-bottom: 1rem;
`;

export const Description = styled.p`
  color: ${(props) => props.theme.colors.text.secondary};
  font-size: 1.1rem;
  margin-bottom: 2rem;
  max-width: 400px;
`;

export const HomeLink = styled(Link)`
  display: inline-block;
  padding: 0.8rem 2rem;
  background: ${(props) => props.theme.colors.primary};
  color: white;
  border-radius: ${(props) => props.theme.borderRadius.md};
  font-weight: 600;
  font-size: 1rem;
  transition: background 0.2s;

  &:hover {
    background: #00b589;
    color: white;
  }
`;
