import React from 'react';
import SEO from '@components/SEO/SEO';
import { Hero, Title, Subtitle, CTAButton, Features, FeatureCard, FeatureIcon } from './Home.styles';

const HomePage: React.FC = () => {
  return (
    <div>
      <SEO
        title="Home - Instant PIX Payments"
        description="Shop at Woovi Shop with instant PIX payments. Experience Brazil's fastest e-commerce platform powered by Woovi's enterprise PIX infrastructure."
        keywords="Woovi Shop, PIX payments, instant checkout, Brazil e-commerce, secure payments, Woovi platform"
        ogUrl="https://woovi-shop.com.br"
      />
      <Hero>
        <Title>Welcome to Woovi Shop</Title>
        <Subtitle>
          Experience the future of e-commerce with instant PIX payments powered by Woovi
        </Subtitle>
        <CTAButton to="/products">Browse Products</CTAButton>
      </Hero>

      <Features>
        <FeatureCard>
          <FeatureIcon>&#x26A1;</FeatureIcon>
          <h3>Woovi PIX Technology</h3>
          <p>Lightning-fast payments with Woovi's enterprise-grade PIX API</p>
        </FeatureCard>
        <FeatureCard>
          <FeatureIcon>&#x1F512;</FeatureIcon>
          <h3>Secure by Woovi</h3>
          <p>Bank-level security powered by Woovi's certified payment infrastructure</p>
        </FeatureCard>
        <FeatureCard>
          <FeatureIcon>&#x1F4E6;</FeatureIcon>
          <h3>Instant Confirmation</h3>
          <p>Real-time order processing with Woovi PIX webhooks</p>
        </FeatureCard>
      </Features>
    </div>
  );
};

export default HomePage;
