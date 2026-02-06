import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from 'react-relay';
import { useSetRecoilState } from 'recoil';
import { authState } from '@atoms/authState/authState';
import { LoginMutation } from '@mutations/LoginMutation';
import type { LoginMutation as LoginMutationType, LoginMutation$data } from '@mutations/__generated__/LoginMutation.graphql';
import {
  Container,
  Form,
  Title,
  FormGroup,
  Label,
  Input,
  Button,
  ErrorMessage,
  InfoBox,
  LinkText,
} from './Login.styles';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const setAuth = useSetRecoilState(authState);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const [commitLogin, isInFlight] = useMutation<LoginMutationType>(LoginMutation);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    commitLogin({
      variables: { email, password },
      onCompleted: (response: LoginMutation$data) => {
        if (response.login) {
          localStorage.setItem('authToken', response.login.token);
          localStorage.setItem('user', JSON.stringify(response.login.user));

          setAuth({
            isAuthenticated: true,
            user: {
              id: response.login.user.id,
              name: response.login.user.name,
              email: response.login.user.email,
              role: response.login.user.role as 'ADMIN' | 'CUSTOMER',
            },
            token: response.login.token,
          });

          if (response.login.user.role === 'ADMIN') {
            navigate('/admin');
          } else {
            navigate('/products');
          }
        }
      },
      onError: (err) => {
        setError(err.message || 'Login failed. Please try again.');
      },
    });
  };

  return (
    <Container>
      <Form onSubmit={handleSubmit}>
        <Title>Login to Woovi Shop</Title>

        <InfoBox>
          <strong>Test Credentials:</strong>
          Admin: admin@woovi-shop.com / Admin123!@#<br />
          Customer: customer@example.com / Customer123!@#
        </InfoBox>

        {error && <ErrorMessage>{error}</ErrorMessage>}

        <FormGroup>
          <Label>Email</Label>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
        </FormGroup>

        <FormGroup>
          <Label>Password</Label>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </FormGroup>

        <Button type="submit" disabled={isInFlight}>
          {isInFlight ? 'Logging in...' : 'Login'}
        </Button>

        <LinkText>
          Don&apos;t have an account? <a href="/register">Register here</a>
        </LinkText>
      </Form>
    </Container>
  );
};

export default LoginPage;
