import { useFragment, graphql } from 'react-relay';
import { useNavigate } from 'react-router-dom';
import { useRecoilState } from 'recoil';
import { cartState, cartHelpers } from '@atoms/cartState/cartState';
import type { ProductCard_product$key } from './__generated__/ProductCard_product.graphql';
import {
  Card,
  ProductImage,
  ProductName,
  ProductDescription,
  ProductPrice,
  ProductStock,
  Button,
} from './ProductCard.styles';

const ProductCardFragment = graphql`
  fragment ProductCard_product on Product {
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
`;

interface ProductCardProps {
  product: ProductCard_product$key;
}

export default function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();
  const data = useFragment(ProductCardFragment, product);
  const [, setCart] = useRecoilState(cartState);

  const handleAddToCart = () => {
    const newItem = {
      productId: data._id,
      name: data.name,
      price: data.price,
      quantity: 1,
      stock: data.stock,
    };

    setCart((currentCart) => cartHelpers.addItem(currentCart, newItem));
  };

  const handleNavigate = () => {
    navigate(`/products/${data.slug || data.id}`);
  };

  return (
    <Card>
      <ProductImage onClick={handleNavigate}>
        {data.category}
      </ProductImage>
      <ProductName onClick={handleNavigate}>
        {data.name}
      </ProductName>
      <ProductDescription>{data.description}</ProductDescription>
      <ProductPrice>R$ {data.price.toFixed(2)}</ProductPrice>
      <ProductStock inStock={data.inStock}>
        {data.inStock ? `${data.stock} in stock` : 'Out of stock'}
      </ProductStock>
      <Button onClick={handleAddToCart} disabled={!data.inStock}>
        {data.inStock ? 'Add to Cart' : 'Out of Stock'}
      </Button>
    </Card>
  );
}
