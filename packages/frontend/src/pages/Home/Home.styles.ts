import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const Hero = styled.div`
  text-align: center;
  padding: ${(props) => props.theme.spacing.xxl} 0;
`;

export const Title = styled.h1`
  color: ${(props) => props.theme.colors.primary};
  margin-bottom: ${(props) => props.theme.spacing.lg};
`;

export const Subtitle = styled.p`
  font-size: ${(props) => props.theme.fontSize.lg};
  color: ${(props) => props.theme.colors.text.secondary};
  margin-bottom: ${(props) => props.theme.spacing.xl};
`;

export const CTAButton = styled(Link)`
  display: inline-block;
  background: ${(props) => props.theme.colors.primary};
  color: ${(props) => props.theme.colors.text.inverse};
  padding: ${(props) => props.theme.spacing.md} ${(props) => props.theme.spacing.xl};
  border-radius: ${(props) => props.theme.borderRadius.lg};
  font-weight: ${(props) => props.theme.fontWeight.semibold};
  font-size: ${(props) => props.theme.fontSize.lg};
  box-shadow: ${(props) => props.theme.shadows.md};
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    box-shadow: ${(props) => props.theme.shadows.lg};
    transform: translateY(-2px);
    color: ${(props) => props.theme.colors.text.inverse};
  }
`;

export const Features = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${(props) => props.theme.spacing.lg};
  margin-top: ${(props) => props.theme.spacing.xxl};
`;

export const FeatureCard = styled.div`
  background: ${(props) => props.theme.colors.background.white};
  padding: ${(props) => props.theme.spacing.lg};
  border-radius: ${(props) => props.theme.borderRadius.lg};
  box-shadow: ${(props) => props.theme.shadows.md};
  text-align: center;
`;

export const FeatureIcon = styled.div`
  font-size: ${(props) => props.theme.fontSize.xxxl};
  margin-bottom: ${(props) => props.theme.spacing.md};
`;
