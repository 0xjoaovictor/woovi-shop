import { graphql } from 'react-relay';

export const DeleteProductMutation = graphql`
  mutation DeleteProductMutation($id: ID!) {
    deleteProduct(id: $id)
  }
`;
