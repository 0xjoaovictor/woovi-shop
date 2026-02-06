#!/bin/bash

# First get the token
TOKEN=$(curl -s -X POST http://localhost:4000/graphql \
  -H 'Content-Type: application/json' \
  -d '{"query":"mutation { login(email: \"admin@woovi-shop.com\", password: \"Admin123!@#\") { token } }"}' \
  | grep -o '"token":"[^"]*' | sed 's/"token":"//')

echo "Token obtained: ${TOKEN:0:20}..."

# Create a product with authentication
curl -s -X POST http://localhost:4000/graphql \
  -H 'Content-Type: application/json' \
  -H "Authorization: Bearer $TOKEN" \
  -d @- <<EOF
{
  "query": "mutation CreateProduct(\$input: CreateProductInput!) { createProduct(input: \$input) { id name description price stock category } }",
  "variables": {
    "input": {
      "name": "Test Product API",
      "description": "This is a test product created via API to test the GraphQL mutations",
      "price": 199.99,
      "stock": 50,
      "category": "Electronics"
    }
  }
}
EOF