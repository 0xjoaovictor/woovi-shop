import { graphql } from 'react-relay';

export const CreateProductMutation = graphql`
  mutation CreateProductMutation($input: CreateProductInput!) {
    createProduct(input: $input) {
      id
      _id
      name
      description
      price
      stock
      category
      slug
      inStock
      createdAt
    }
  }
`;
