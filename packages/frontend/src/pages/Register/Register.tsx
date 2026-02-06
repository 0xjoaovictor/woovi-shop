import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useMutation } from 'react-relay';
import { RegisterMutation } from '@mutations/RegisterMutation';
import type { RegisterMutation as RegisterMutationType, RegisterMutation$data } from '@mutations/__generated__/RegisterMutation.graphql';
import {
  Container,
  RegisterBox,
  Logo,
  Subtitle,
  Form,
  FormGroup,
  Label,
  Input,
  Select,
  Button,
  Alert,
  LoginLink,
  PasswordStrength,
  StrengthBar,
  PasswordHint,
} from './Register.styles';

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'CUSTOMER',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [commitRegister, isInFlight] = useMutation<RegisterMutationType>(RegisterMutation);

  const getPasswordStrength = (password: string): number => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;
    return strength;
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const strengthColors = ['#ff4444', '#ff9800', '#ffc107', '#4caf50'];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!formData.name || !formData.email || !formData.password) {
      setError('All fields are required');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    commitRegister({
      variables: {
        input: {
          name: formData.name,
          email: formData.email,
          password: formData.password,
        },
      },
      onCompleted: (response: RegisterMutation$data) => {
        if (response.register) {
          setSuccess(true);

          localStorage.setItem('authToken', response.register.token);
          localStorage.setItem('user', JSON.stringify(response.register.user));

          setTimeout(() => {
            navigate(response.register?.user.role === 'ADMIN' ? '/admin' : '/products');
          }, 1500);
        }
      },
      onError: (err) => {
        setError(err.message || 'Failed to register. Please try again.');
      },
    });
  };

  return (
    <Container>
      <RegisterBox>
        <Logo>Woovi Shop</Logo>
        <Subtitle>Create your account</Subtitle>

        {error && <Alert type="error">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Full Name</Label>
            <Input
              type="text"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>Email Address</Label>
            <Input
              type="email"
              name="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>Password</Label>
            <Input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            {formData.password && (
              <>
                <PasswordStrength>
                  {[0, 1, 2, 3].map((i) => (
                    <StrengthBar
                      key={i}
                      active={i < passwordStrength}
                      color={strengthColors[Math.min(passwordStrength - 1, 3)]}
                    />
                  ))}
                </PasswordStrength>
                <PasswordHint>
                  Password strength: {
                    passwordStrength === 0 ? 'Very weak' :
                    passwordStrength === 1 ? 'Weak' :
                    passwordStrength === 2 ? 'Fair' :
                    passwordStrength === 3 ? 'Good' : 'Strong'
                  }
                </PasswordHint>
              </>
            )}
          </FormGroup>

          <FormGroup>
            <Label>Confirm Password</Label>
            <Input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>Account Type</Label>
            <Select
              name="role"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="CUSTOMER">Customer</option>
              <option value="ADMIN">Admin (for demo purposes)</option>
            </Select>
          </FormGroup>

          <Button type="submit" disabled={isInFlight || success}>
            {success ? 'Account Created! Redirecting...' : isInFlight ? 'Creating Account...' : 'Create Account'}
          </Button>
        </Form>

        <LoginLink>
          Already have an account? <Link to="/login">Sign in</Link>
        </LoginLink>
      </RegisterBox>
    </Container>
  );
};

export default RegisterPage;
