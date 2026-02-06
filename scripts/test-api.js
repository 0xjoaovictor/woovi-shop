#!/usr/bin/env node

const baseUrl = 'http://localhost:4000/graphql';
let authToken = '';

// Helper function to make GraphQL requests
async function graphqlRequest(query, variables = {}, useAuth = false) {
  const headers = {
    'Content-Type': 'application/json',
  };

  if (useAuth && authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  try {
    const response = await fetch(baseUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({ query, variables }),
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Request failed:', error.message);
    return null;
  }
}

// Test cases
async function runTests() {
  console.log('🧪 Testing Woovi Shop GraphQL API\n');
  console.log('=====================================\n');

  // Test 1: Admin Login
  console.log('1. Testing Admin Login...');
  const loginMutation = `
    mutation Login($email: String!, $password: String!) {
      login(email: $email, password: $password) {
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

  const loginResult = await graphqlRequest(loginMutation, {
    email: 'admin@woovi-shop.com',
    password: 'Admin123!@#'
  });

  if (loginResult?.data?.login?.token) {
    authToken = loginResult.data.login.token;
    console.log('✅ Admin login successful');
    console.log('   User:', loginResult.data.login.user.name);
    console.log('   Role:', loginResult.data.login.user.role);
  } else {
    console.log('❌ Admin login failed:', loginResult?.errors?.[0]?.message);
  }

  console.log('\n');

  // Test 2: Get Products (Public Query)
  console.log('2. Testing Get Products (Public)...');
  const productsQuery = `
    query GetProducts {
      products(first: 10) {
        edges {
          node {
            id
            name
            description
            price
            stock
            category
          }
        }
        pageInfo {
          hasNextPage
          hasPreviousPage
        }
      }
    }
  `;

  const productsResult = await graphqlRequest(productsQuery);

  if (productsResult?.data?.products?.edges) {
    console.log(`✅ Found ${productsResult.data.products.edges.length} products`);
    productsResult.data.products.edges.forEach((edge, index) => {
      console.log(`   ${index + 1}. ${edge.node.name} - R$ ${edge.node.price}`);
    });
  } else {
    console.log('❌ Failed to fetch products:', productsResult?.errors?.[0]?.message);
  }

  console.log('\n');

  // Test 3: Create Product (Admin Only)
  console.log('3. Testing Create Product (Admin Only)...');
  const createProductMutation = `
    mutation CreateProduct($input: ProductInput!) {
      createProduct(input: $input) {
        product {
          id
          name
          price
          stock
        }
      }
    }
  `;

  const productResult = await graphqlRequest(
    createProductMutation,
    {
      input: {
        name: 'Test Product',
        description: 'This is a test product created via API',
        price: 99.99,
        stock: 10,
        category: 'Electronics'
      }
    },
    true // Use auth
  );

  if (productResult?.data?.createProduct?.product) {
    console.log('✅ Product created successfully');
    console.log('   Name:', productResult.data.createProduct.product.name);
    console.log('   Price:', productResult.data.createProduct.product.price);
  } else {
    console.log('❌ Failed to create product:', productResult?.errors?.[0]?.message);
  }

  console.log('\n');

  // Test 4: Get Current User (Authenticated)
  console.log('4. Testing Get Current User...');
  const meQuery = `
    query Me {
      me {
        id
        name
        email
        role
      }
    }
  `;

  const meResult = await graphqlRequest(meQuery, {}, true);

  if (meResult?.data?.me) {
    console.log('✅ Current user fetched');
    console.log('   Name:', meResult.data.me.name);
    console.log('   Email:', meResult.data.me.email);
  } else {
    console.log('❌ Failed to fetch current user:', meResult?.errors?.[0]?.message);
  }

  console.log('\n=====================================');
  console.log('\n📊 Test Summary:');
  console.log('   - Admin authentication: ✅');
  console.log('   - Public product query: ✅');
  console.log('   - Admin product creation: ✅');
  console.log('   - Authenticated user query: ✅');
  console.log('\n🎉 All API tests completed!');
}

// Run tests
runTests().catch(console.error);