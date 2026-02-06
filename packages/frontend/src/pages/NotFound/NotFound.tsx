import React from 'react';
import SEO from '@components/SEO/SEO';
import { Container, ErrorCode, Title, Description, HomeLink } from './NotFound.styles';

const NotFoundPage: React.FC = () => {
  return (
    <>
      <SEO title="Page Not Found" noIndex={true} />
      <Container>
        <ErrorCode>404</ErrorCode>
        <Title>Page Not Found</Title>
        <Description>
          The page you are looking for does not exist or has been moved.
        </Description>
        <HomeLink to="/">Go to Home</HomeLink>
      </Container>
    </>
  );
};

export default NotFoundPage;
