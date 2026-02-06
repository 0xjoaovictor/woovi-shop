import { Suspense, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLazyLoadQuery, graphql } from 'react-relay';
import { useRecoilState, useRecoilValue } from 'recoil';
import { cartState, cartHelpers, cartItemsCountSelector } from '@atoms/cartState/cartState';
import Cart from '@components/Cart/Cart';
import { ProductDetailSkeleton } from '@components/Skeleton/Skeleton';
import type { ProductDetailQuery as ProductDetailQueryType } from './__generated__/ProductDetailQuery.graphql';
import {
  Container,
  BackButton,
  ProductGrid,
  ProductImage,
  ProductInfo,
  Category,
  ProductName,
  ProductDescription,
  PriceSection,
  Price,
  PriceLabel,
  StockInfo,
  PurchaseSection,
  QuantitySelector,
  QuantityLabel,
  QuantityControl,
  QuantityButton,
  QuantityInput,
  AddToCartButton,
  BuyNowButton,
  SpecsSection,
  SpecsTitle,
  SpecsList,
  SpecLabel,
  SpecValue,
  SubtotalText,
  ErrorState,
  CartButton,
  CartCount,
} from './ProductDetail.styles';

const ProductDetailQueryDef = graphql`
  query ProductDetailQuery($slug: String!) {
    product(slug: $slug) {
      id
      _id
      name
      description
      price
      stock
      category
      slug
      inStock
    }
  }
`;

interface ProductDetailInnerProps {
  slug: string;
}

function ProductDetailInner({ slug }: ProductDetailInnerProps) {
  const navigate = useNavigate();
  const data = useLazyLoadQuery<ProductDetailQueryType>(
    ProductDetailQueryDef,
    { slug },
  );
  const [quantity, setQuantity] = useState(1);
  const [, setCart] = useRecoilState(cartState);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const cartItemsCount = useRecoilValue(cartItemsCountSelector);

  const product = data.product;

  if (!product) {
    return (
      <Container>
        <ErrorState>Product not found</ErrorState>
        <BackButton onClick={() => navigate('/products')}>
          &larr; Back to Products
        </BackButton>
      </Container>
    );
  }

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    const newItem = {
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity,
      stock: product.stock,
    };

    setCart((currentCart) => cartHelpers.addItem(currentCart, newItem));
    setIsCartOpen(true);
    setQuantity(1);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  return (
    <>
      <CartButton onClick={() => setIsCartOpen(!isCartOpen)}>
        Cart {cartItemsCount > 0 && <CartCount>{cartItemsCount}</CartCount>}
      </CartButton>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      <Container>
        <BackButton onClick={() => navigate('/products')}>
          &larr; Back to Products
        </BackButton>

        <ProductGrid>
          <ProductImage>
            {product.category}
          </ProductImage>

          <ProductInfo>
            <div>
              <Category>{product.category}</Category>
              <ProductName>{product.name}</ProductName>
              <ProductDescription>{product.description}</ProductDescription>
            </div>

            <PriceSection>
              <Price>R$ {product.price.toFixed(2)}</Price>
              <PriceLabel>Price per unit</PriceLabel>
            </PriceSection>

            <StockInfo inStock={product.inStock}>
              {product.inStock ? (
                <>
                  &#x2713; In Stock &bull; {product.stock} units available
                </>
              ) : (
                <>
                  &#x2717; Out of Stock
                </>
              )}
            </StockInfo>

            {product.inStock && (
              <PurchaseSection>
                <QuantitySelector>
                  <QuantityLabel>Quantity:</QuantityLabel>
                  <QuantityControl>
                    <QuantityButton
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                    >
                      -
                    </QuantityButton>
                    <QuantityInput
                      type="text"
                      value={quantity}
                      readOnly
                    />
                    <QuantityButton
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= product.stock}
                    >
                      +
                    </QuantityButton>
                  </QuantityControl>
                  <SubtotalText>
                    Total: R$ {(product.price * quantity).toFixed(2)}
                  </SubtotalText>
                </QuantitySelector>

                <AddToCartButton
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                >
                  Add to Cart
                </AddToCartButton>

                <BuyNowButton
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                >
                  Buy Now
                </BuyNowButton>
              </PurchaseSection>
            )}
          </ProductInfo>
        </ProductGrid>

        <SpecsSection>
          <SpecsTitle>Product Specifications</SpecsTitle>
          <SpecsList>
            <SpecLabel>SKU:</SpecLabel>
            <SpecValue>{product._id}</SpecValue>

            <SpecLabel>Category:</SpecLabel>
            <SpecValue>{product.category}</SpecValue>

            <SpecLabel>Stock:</SpecLabel>
            <SpecValue>{product.stock} units</SpecValue>


            <SpecLabel>Slug:</SpecLabel>
            <SpecValue>{product.slug}</SpecValue>
          </SpecsList>
        </SpecsSection>
      </Container>
    </>
  );
}

const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  if (!slug) {
    return (
      <Container>
        <ErrorState>Product not found</ErrorState>
      </Container>
    );
  }

  return (
    <Suspense fallback={<ProductDetailSkeleton />}>
      <ProductDetailInner slug={slug} />
    </Suspense>
  );
};

export default ProductDetailPage;
