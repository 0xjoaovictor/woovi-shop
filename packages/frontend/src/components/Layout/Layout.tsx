import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutContainer,
  Header,
  Nav,
  Logo,
  NavLinks,
  NavLink,
  MenuIcon,
  DropdownMenu,
  DropdownItem,
  DropdownDivider,
  Main,
  Footer,
} from './Layout.styles';

const Layout: React.FC = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const token = localStorage.getItem('authToken');
  const userStr = localStorage.getItem('user');
  const isAuthenticated = !!token;

  let isAdmin = false;
  try {
    const user = userStr ? JSON.parse(userStr) : null;
    isAdmin = user?.role === 'ADMIN';
  } catch {
    isAdmin = false;
  }

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <LayoutContainer>
      <Header>
        <Nav>
          <Logo to="/">Woovi Shop</Logo>
          <NavLinks>
            <NavLink to="/products">Products</NavLink>
            <MenuIcon
              onMouseEnter={() => setMenuOpen(true)}
              onMouseLeave={() => setMenuOpen(false)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
              </svg>
              <DropdownMenu $isOpen={menuOpen}>
                {isAuthenticated ? (
                  <>
                    <DropdownItem to="/orders">My Orders</DropdownItem>
                    {isAdmin && <DropdownItem to="/admin">Admin Panel</DropdownItem>}
                    <DropdownDivider />
                    <DropdownItem to="#" onClick={handleLogout}>
                      Logout
                    </DropdownItem>
                  </>
                ) : (
                  <>
                    <DropdownItem to="/login">Login</DropdownItem>
                    <DropdownItem to="/register">Register</DropdownItem>
                  </>
                )}
              </DropdownMenu>
            </MenuIcon>
          </NavLinks>
        </Nav>
      </Header>
      <Main>
        <Outlet />
      </Main>
      <Footer>
        <p>&copy; 2026 Woovi Shop - Pay with PIX instantly</p>
        <p style={{ color: '#00D69D', marginTop: '8px' }}>
          Powered by Woovi PIX Platform
        </p>
      </Footer>
    </LayoutContainer>
  );
};

export default Layout;
