import { graphql } from 'react-relay';

export const UpdateProductMutation = graphql`
  mutation UpdateProductMutation($id: ID!, $input: UpdateProductInput!) {
    updateProduct(id: $id, input: $input) {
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
