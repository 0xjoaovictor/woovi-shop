import { Suspense, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLazyLoadQuery, useMutation, graphql } from 'react-relay';
import { CreateProductMutation } from '@mutations/CreateProductMutation';
import { UpdateProductMutation } from '@mutations/UpdateProductMutation';
import { DeleteProductMutation } from '@mutations/DeleteProductMutation';
import { AdminDashboardSkeleton } from '@components/Skeleton/Skeleton';
import type { AdminDashboardQuery as AdminDashboardQueryType } from './__generated__/AdminDashboardQuery.graphql';
import type { CreateProductMutation as CreateProductMutationType } from '@mutations/__generated__/CreateProductMutation.graphql';
import type { UpdateProductMutation as UpdateProductMutationType } from '@mutations/__generated__/UpdateProductMutation.graphql';
import type { DeleteProductMutation as DeleteProductMutationType } from '@mutations/__generated__/DeleteProductMutation.graphql';
import {
  Container,
  Header,
  Title,
  Button,
  ProductsTable,
  Thead,
  Th,
  Tbody,
  Tr,
  Td,
  StockBadge,
  ActionButtons,
  ActionButton,
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
  CloseButton,
  Form,
  FormGroup,
  Label,
  Input,
  Textarea,
  Select,
  FormButtons,
  StatsGrid,
  StatCard,
  StatLabel,
  StatValue,
  Alert,
  AddButtonWrapper,
} from './AdminDashboard.styles';

const AdminDashboardQueryDef = graphql`
  query AdminDashboardQuery {
    products(first: 100) {
      edges {
        node {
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
    }
  }
`;

interface AdminProduct {
  id: string;
  _id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  slug: string;
  inStock: boolean;
  createdAt: string;
}

function AdminDashboardInner() {
  const navigate = useNavigate();
  const data = useLazyLoadQuery<AdminDashboardQueryType>(AdminDashboardQueryDef, {}, { fetchPolicy: 'network-only' });

  const products: AdminProduct[] = (data.products?.edges ?? [])
    .filter((edge): edge is NonNullable<typeof edge> => edge != null && edge.node != null)
    .map(edge => edge.node as AdminProduct);

  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category: 'Electronics',
  });

  const [commitCreateProduct, isCreating] = useMutation<CreateProductMutationType>(CreateProductMutation);
  const [commitUpdateProduct, isUpdating] = useMutation<UpdateProductMutationType>(UpdateProductMutation);
  const [commitDeleteProduct, isDeleting] = useMutation<DeleteProductMutationType>(DeleteProductMutation);

  const isMutating = isCreating || isUpdating || isDeleting;

  const resetForm = () => {
    setFormData({ name: '', description: '', price: '', stock: '', category: 'Electronics' });
    setEditingProduct(null);
  };

  const handleNewProduct = () => {
    resetForm();
    setShowModal(true);
  };

  const handleEdit = (product: AdminProduct) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      stock: product.stock.toString(),
      category: product.category,
    });
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isEdit = !!editingProduct;

    const input = {
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
      category: formData.category,
    };

    const onSuccess = (action: string) => {
      setAlert({ type: 'success', message: `Product ${action} successfully!` });
      setShowModal(false);
      resetForm();
      // Force refetch by resetting the component
      window.location.reload();
    };

    const onError = (err: Error) => {
      setAlert({ type: 'error', message: err.message || 'Operation failed. Please try again.' });
    };

    if (isEdit) {
      commitUpdateProduct({
        variables: { id: editingProduct.id, input },
        onCompleted: () => onSuccess('updated'),
        onError,
      });
    } else {
      commitCreateProduct({
        variables: { input },
        onCompleted: () => onSuccess('created'),
        onError,
      });
    }
  };

  const handleDelete = (productId: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    commitDeleteProduct({
      variables: { id: productId },
      onCompleted: () => {
        setAlert({ type: 'success', message: 'Product deleted successfully!' });
        window.location.reload();
      },
      onError: (err) => {
        setAlert({ type: 'error', message: err.message || 'Failed to delete product' });
      },
    });
  };

  const stats = {
    totalProducts: products.length,
    inStock: products.filter(p => p.inStock).length,
    outOfStock: products.filter(p => !p.inStock).length,
    totalValue: products.reduce((sum, p) => sum + (p.price * p.stock), 0),
  };

  return (
    <Container>
      <Header>
        <Title>Admin Dashboard</Title>
        <Button onClick={() => navigate('/products')}>View Store</Button>
      </Header>

      {alert && (
        <Alert type={alert.type}>
          {alert.message}
        </Alert>
      )}

      <StatsGrid>
        <StatCard>
          <StatLabel>Total Products</StatLabel>
          <StatValue>{stats.totalProducts}</StatValue>
        </StatCard>
        <StatCard>
          <StatLabel>In Stock</StatLabel>
          <StatValue>{stats.inStock}</StatValue>
        </StatCard>
        <StatCard>
          <StatLabel>Out of Stock</StatLabel>
          <StatValue>{stats.outOfStock}</StatValue>
        </StatCard>
        <StatCard>
          <StatLabel>Total Inventory Value</StatLabel>
          <StatValue style={{ fontSize: '1.3rem' }}>R$ {stats.totalValue.toFixed(2)}</StatValue>
        </StatCard>
      </StatsGrid>

      <AddButtonWrapper>
        <Button onClick={handleNewProduct}>+ Add New Product</Button>
      </AddButtonWrapper>

      <ProductsTable>
        <Thead>
          <tr>
            <Th>Name</Th>
            <Th>Category</Th>
            <Th>Price</Th>
            <Th>Stock</Th>
            <Th>Status</Th>
            <Th>Actions</Th>
          </tr>
        </Thead>
        <Tbody>
          {products.map((product) => (
            <Tr key={product.id}>
              <Td>{product.name}</Td>
              <Td>{product.category}</Td>
              <Td>R$ {product.price.toFixed(2)}</Td>
              <Td>{product.stock}</Td>
              <Td>
                <StockBadge inStock={product.inStock}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </StockBadge>
              </Td>
              <Td>
                <ActionButtons>
                  <ActionButton onClick={() => handleEdit(product)}>
                    Edit
                  </ActionButton>
                  <ActionButton danger onClick={() => handleDelete(product.id)}>
                    Delete
                  </ActionButton>
                </ActionButtons>
              </Td>
            </Tr>
          ))}
        </Tbody>
      </ProductsTable>

      {showModal && (
        <Modal onClick={() => setShowModal(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <ModalTitle>
                {editingProduct ? 'Edit Product' : 'New Product'}
              </ModalTitle>
              <CloseButton onClick={() => setShowModal(false)}>&times;</CloseButton>
            </ModalHeader>

            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <Label>Product Name</Label>
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label>Description</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label>Category</Label>
                <Select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  <option value="Electronics">Electronics</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Books">Books</option>
                  <option value="Home & Garden">Home & Garden</option>
                  <option value="Sports">Sports</option>
                  <option value="Toys">Toys</option>
                  <option value="Other">Other</option>
                </Select>
              </FormGroup>

              <FormGroup>
                <Label>Price (R$)</Label>
                <Input
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label>Stock Quantity</Label>
                <Input
                  type="number"
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  required
                />
              </FormGroup>

              <FormButtons>
                <Button type="submit" disabled={isMutating}>
                  {editingProduct ? 'Update Product' : 'Create Product'}
                </Button>
                <Button type="button" onClick={() => setShowModal(false)}>
                  Cancel
                </Button>
              </FormButtons>
            </Form>
          </ModalContent>
        </Modal>
      )}
    </Container>
  );
}

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const isAuthenticated = !!localStorage.getItem('authToken');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  if (!isAuthenticated || user.role !== 'ADMIN') {
    navigate('/login');
    return null;
  }

  return (
    <Suspense fallback={<AdminDashboardSkeleton />}>
      <AdminDashboardInner />
    </Suspense>
  );
};

export default AdminDashboard;
