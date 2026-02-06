/**
 * Common styled components for reuse across the application
 */

import styled, { css } from 'styled-components';

// Container
export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${props => props.theme.spacing.lg} ${props => props.theme.spacing.xl};

  @media (max-width: 768px) {
    padding: ${props => props.theme.spacing.md};
  }
`;

// Card
export const Card = styled.div<{ clickable?: boolean }>`
  background: ${props => props.theme.colors.background.white};
  border-radius: ${props => props.theme.borderRadius.lg};
  box-shadow: ${props => props.theme.shadows.md};
  padding: ${props => props.theme.spacing.lg};
  transition: all 0.2s ease;

  ${props => props.clickable && css`
    cursor: pointer;

    &:hover {
      transform: translateY(-4px);
      box-shadow: ${props => props.theme.shadows.lg};
    }
  `}
`;

// Button base styles
const buttonBase = css`
  border: none;
  border-radius: ${props => props.theme.borderRadius.md};
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.lg};
  font-size: 1rem;
  font-weight: ${props => props.theme.fontWeight.semibold};
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${props => props.theme.spacing.sm};

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

// Primary Button
export const PrimaryButton = styled.button`
  ${buttonBase}
  background: ${props => props.theme.colors.primary};
  color: ${props => props.theme.colors.text.inverse};

  &:hover:not(:disabled) {
    background: ${props => props.theme.colors.hover.primary};
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.md};
  }
`;

// Secondary Button
export const SecondaryButton = styled.button`
  ${buttonBase}
  background: ${props => props.theme.colors.secondary};
  color: ${props => props.theme.colors.text.inverse};

  &:hover:not(:disabled) {
    background: ${props => props.theme.colors.hover.secondary};
  }
`;

// Outline Button
export const OutlineButton = styled.button`
  ${buttonBase}
  background: transparent;
  border: 2px solid ${props => props.theme.colors.primary};
  color: ${props => props.theme.colors.primary};

  &:hover:not(:disabled) {
    background: ${props => props.theme.colors.primary};
    color: ${props => props.theme.colors.text.inverse};
  }
`;

// Title
export const Title = styled.h1`
  color: ${props => props.theme.colors.secondary};
  font-size: 2.5rem;
  font-weight: ${props => props.theme.fontWeight.bold};
  margin-bottom: ${props => props.theme.spacing.lg};

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

// Subtitle
export const Subtitle = styled.h2`
  color: ${props => props.theme.colors.secondary};
  font-size: 1.75rem;
  font-weight: ${props => props.theme.fontWeight.semibold};
  margin-bottom: ${props => props.theme.spacing.md};
`;

// Text
export const Text = styled.p<{ secondary?: boolean }>`
  color: ${props => props.secondary ? props.theme.colors.text.secondary : props.theme.colors.text.primary};
  line-height: 1.6;
  margin-bottom: ${props => props.theme.spacing.sm};
`;

// Grid
export const Grid = styled.div<{ columns?: number; gap?: string }>`
  display: grid;
  grid-template-columns: repeat(${props => props.columns || 3}, 1fr);
  gap: ${props => props.gap || props.theme.spacing.lg};

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

// Flex
export const Flex = styled.div<{
  direction?: 'row' | 'column';
  justify?: string;
  align?: string;
  gap?: string;
  wrap?: boolean;
}>`
  display: flex;
  flex-direction: ${props => props.direction || 'row'};
  justify-content: ${props => props.justify || 'flex-start'};
  align-items: ${props => props.align || 'stretch'};
  gap: ${props => props.gap || '0'};
  ${props => props.wrap && 'flex-wrap: wrap;'}
`;

// Input
export const Input = styled.input`
  width: 100%;
  padding: ${props => props.theme.spacing.md};
  border: 1px solid ${props => props.theme.colors.border.light};
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: 1rem;
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(0, 214, 157, 0.1);
  }

  &:disabled {
    background: ${props => props.theme.colors.background.gray};
    cursor: not-allowed;
  }
`;

// Label
export const Label = styled.label`
  display: block;
  color: ${props => props.theme.colors.text.primary};
  font-weight: ${props => props.theme.fontWeight.medium};
  margin-bottom: ${props => props.theme.spacing.sm};
`;

// Error Message
export const ErrorMessage = styled.span`
  color: ${props => props.theme.colors.status.error};
  font-size: 0.875rem;
  margin-top: ${props => props.theme.spacing.xs};
  display: block;
`;

// Success Message
export const SuccessMessage = styled.span`
  color: ${props => props.theme.colors.status.success};
  font-size: 0.875rem;
  margin-top: ${props => props.theme.spacing.xs};
  display: block;
`;

// Alert
export const Alert = styled.div<{ type: 'success' | 'error' | 'warning' | 'info' }>`
  padding: ${props => props.theme.spacing.md};
  border-radius: ${props => props.theme.borderRadius.md};
  margin-bottom: ${props => props.theme.spacing.lg};

  ${props => {
    switch (props.type) {
      case 'success':
        return css`
          background: rgba(0, 214, 157, 0.1);
          color: ${props.theme.colors.status.success};
          border: 1px solid ${props.theme.colors.status.success};
        `;
      case 'error':
        return css`
          background: rgba(255, 68, 68, 0.1);
          color: ${props.theme.colors.status.error};
          border: 1px solid ${props.theme.colors.status.error};
        `;
      case 'warning':
        return css`
          background: rgba(255, 165, 0, 0.1);
          color: ${props.theme.colors.status.warning};
          border: 1px solid ${props.theme.colors.status.warning};
        `;
      case 'info':
        return css`
          background: rgba(19, 58, 112, 0.1);
          color: ${props.theme.colors.secondary};
          border: 1px solid ${props.theme.colors.secondary};
        `;
    }
  }}
`;

// Loading Spinner
export const Spinner = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid ${props => props.theme.colors.background.gray};
  border-top: 4px solid ${props => props.theme.colors.primary};
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

// Center
export const Center = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
`;

// Divider
export const Divider = styled.hr`
  border: none;
  height: 1px;
  background: ${props => props.theme.colors.border.light};
  margin: ${props => props.theme.spacing.lg} 0;
`;

// Badge
export const Badge = styled.span<{ variant?: 'primary' | 'secondary' | 'success' | 'error' }>`
  display: inline-block;
  padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.sm};
  border-radius: ${props => props.theme.borderRadius.sm};
  font-size: 0.875rem;
  font-weight: ${props => props.theme.fontWeight.semibold};

  ${props => {
    switch (props.variant || 'primary') {
      case 'primary':
        return css`
          background: ${props.theme.colors.primary};
          color: ${props.theme.colors.text.inverse};
        `;
      case 'secondary':
        return css`
          background: ${props.theme.colors.secondary};
          color: ${props.theme.colors.text.inverse};
        `;
      case 'success':
        return css`
          background: ${props.theme.colors.status.success};
          color: ${props.theme.colors.text.inverse};
        `;
      case 'error':
        return css`
          background: ${props.theme.colors.status.error};
          color: ${props.theme.colors.text.inverse};
        `;
    }
  }}
`;