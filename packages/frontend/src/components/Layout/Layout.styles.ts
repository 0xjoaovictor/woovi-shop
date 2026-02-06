import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const LayoutContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

export const Header = styled.header`
  background: ${(props) => props.theme.colors.secondary};
  color: ${(props) => props.theme.colors.text.inverse};
  padding: ${(props) => props.theme.spacing.md} ${(props) => props.theme.spacing.xl};
  box-shadow: ${(props) => props.theme.shadows.md};
`;

export const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
`;

export const Logo = styled(Link)`
  font-size: ${(props) => props.theme.fontSize.xl};
  font-weight: ${(props) => props.theme.fontWeight.bold};
  color: ${(props) => props.theme.colors.primary};

  &:hover {
    color: ${(props) => props.theme.colors.hover.primary};
  }
`;

export const NavLinks = styled.div`
  display: flex;
  gap: ${(props) => props.theme.spacing.lg};
  align-items: center;
`;

export const NavLink = styled(Link)`
  color: ${(props) => props.theme.colors.text.inverse};
  font-weight: ${(props) => props.theme.fontWeight.medium};

  &:hover {
    color: ${(props) => props.theme.colors.primary};
  }
`;

export const MenuIcon = styled.div`
  position: relative;
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;

  svg {
    width: 24px;
    height: 24px;
    fill: ${(props) => props.theme.colors.text.inverse};
    display: block;
  }

  &:hover svg {
    fill: ${(props) => props.theme.colors.primary};
  }
`;

export const DropdownMenu = styled.div<{ $isOpen: boolean }>`
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 0.5rem;
  background: white;
  border-radius: ${(props) => props.theme.borderRadius.md};
  box-shadow: ${(props) => props.theme.shadows.lg};
  min-width: 180px;
  z-index: 1000;
  opacity: ${props => props.$isOpen ? 1 : 0};
  visibility: ${props => props.$isOpen ? 'visible' : 'hidden'};
  transform: ${props => props.$isOpen ? 'translateY(0)' : 'translateY(-10px)'};
  transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s;
`;

export const DropdownItem = styled(Link)`
  display: block;
  padding: 0.75rem 1rem;
  color: ${(props) => props.theme.colors.text.primary};
  font-weight: ${(props) => props.theme.fontWeight.medium};
  transition: background 0.2s;

  &:hover {
    background: ${(props) => props.theme.colors.background.gray};
    color: ${(props) => props.theme.colors.primary};
  }

  &:first-child {
    border-radius: ${(props) => props.theme.borderRadius.md} ${(props) => props.theme.borderRadius.md} 0 0;
  }

  &:last-child {
    border-radius: 0 0 ${(props) => props.theme.borderRadius.md} ${(props) => props.theme.borderRadius.md};
  }
`;

export const DropdownDivider = styled.div`
  height: 1px;
  background: ${(props) => props.theme.colors.border.light};
  margin: 0.25rem 0;
`;

export const Main = styled.main`
  flex: 1;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: ${(props) => props.theme.spacing.xl};
`;

export const Footer = styled.footer`
  background: ${(props) => props.theme.colors.background.gray};
  padding: ${(props) => props.theme.spacing.lg};
  text-align: center;
  color: ${(props) => props.theme.colors.text.secondary};
  border-top: 1px solid ${(props) => props.theme.colors.border.light};
`;
