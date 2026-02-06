import { graphql } from 'react-relay';

export const RegisterMutation = graphql`
  mutation RegisterMutation($input: RegisterInput!) {
    register(input: $input) {
      token
      user {
        id
        name
        email
        role
      }
    }
  }
`;
