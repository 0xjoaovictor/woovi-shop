import { Suspense, useState, useCallback } from 'react';
import { useLazyLoadQuery, usePaginationFragment, graphql } from 'react-relay';
import { useRecoilValue } from 'recoil';
import { cartItemsCountSelector } from '@atoms/cartState/cartState';
import Cart from '@components/Cart/Cart';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import ProductCard from '@components/ProductCard/ProductCard';
import SEO from '@components/SEO/SEO';
import { ProductListSkeleton } from '@components/Skeleton/Skeleton';
import type { ProductListQuery as ProductListQueryType } from './__generated__/ProductListQuery.graphql';
import type { ProductList_query$key } from './__generated__/ProductList_query.graphql';
import {
  Container,
  ProductGrid,
  LoadMoreButton,
  CartButton,
  CartCount,
} from './ProductList.styles';

const ProductListQueryDef = graphql`
  query ProductListQuery {
    ...ProductList_query
  }
`;

const ProductListFragment = graphql`
  fragment ProductList_query on Query
    @argumentDefinitions(
      count: { type: "Int", defaultValue: 6 }
      cursor: { type: "String" }
    )
    @refetchable(queryName: "ProductListPaginationQuery") {
    products(first: $count, after: $cursor)
      @connection(key: "ProductList_products") {
      edges {
        node {
          id
          ...ProductCard_product
        }
      }
    }
  }
`;

interface ProductListContentProps {
  queryRef: ProductList_query$key;
}

function ProductListContent({ queryRef }: ProductListContentProps) {
  const { data, loadNext, hasNext, isLoadingNext } = usePaginationFragment(
    ProductListFragment,
    queryRef,
  );

  const edges = data.products?.edges ?? [];

  return (
    <>
      <ProductGrid>
        {edges
          .filter((edge): edge is NonNullable<typeof edge> & { readonly node: NonNullable<NonNullable<typeof edge>['node']> } => edge != null && edge.node != null)
          .map((edge) => (
            <ProductCard key={edge.node.id} product={edge.node} />
          ))}
      </ProductGrid>

      {hasNext && (
        <LoadMoreButton
          onClick={() => loadNext(6)}
          disabled={isLoadingNext}
        >
          {isLoadingNext ? 'Loading...' : 'Load More Products'}
        </LoadMoreButton>
      )}
    </>
  );
}

function ProductListInner({ fetchKey }: { fetchKey: number }) {
  const data = useLazyLoadQuery<ProductListQueryType>(
    ProductListQueryDef,
    {},
    { fetchPolicy: 'store-or-network', fetchKey },
  );

  return <ProductListContent queryRef={data} />;
}

const ProductListPage: React.FC = () => {
  const cartItemsCount = useRecoilValue(cartItemsCountSelector);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [fetchKey, setFetchKey] = useState(0);

  const handleRetry = useCallback(() => {
    setFetchKey((prev) => prev + 1);
  }, []);

  return (
    <>
      <SEO
        title="Products - Browse Our Catalog"
        description="Explore our wide selection of products with instant PIX checkout. Shop electronics, fashion, home goods and more at Woovi Shop."
        keywords="products, shop online, PIX payments, Woovi marketplace, electronics, fashion, instant checkout"
        ogUrl="https://woovi-shop.com.br/products"
      />
      <CartButton onClick={() => setIsCartOpen(!isCartOpen)}>
        Cart {cartItemsCount > 0 && <CartCount>{cartItemsCount}</CartCount>}
      </CartButton>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      <Container>
        <h1>Our Products</h1>
        <ErrorBoundary key={fetchKey} onRetry={handleRetry}>
          <Suspense fallback={<ProductListSkeleton />}>
            <ProductListInner fetchKey={fetchKey} />
          </Suspense>
        </ErrorBoundary>
      </Container>
    </>
  );
};

export default ProductListPage;
