#!/bin/bash

# First login as customer
echo "Logging in as customer..."
TOKEN=$(curl -s -X POST http://localhost:4000/graphql \
  -H 'Content-Type: application/json' \
  -d '{"query":"mutation { login(email: \"customer@example.com\", password: \"Customer123!@#\") { token } }"}' \
  | grep -o '"token":"[^"]*' | sed 's/"token":"//')

echo "Token obtained: ${TOKEN:0:20}..."

# Get a product ID first
echo -e "\nGetting product ID..."
GLOBAL_ID=$(curl -s -X POST http://localhost:4000/graphql \
  -H 'Content-Type: application/json' \
  -d '{"query":"{ products(first: 1) { edges { node { id _id } } } }"}' \
  | grep -o '"_id":"[^"]*' | head -1 | sed 's/"_id":"//')

echo "Product MongoDB ID: $GLOBAL_ID"

# Create an order
echo -e "\nCreating order with PIX payment..."
curl -s -X POST http://localhost:4000/graphql \
  -H 'Content-Type: application/json' \
  -H "Authorization: Bearer $TOKEN" \
  -d @- <<EOF | python3 -c "import sys, json; data=json.load(sys.stdin); print(json.dumps(data, indent=2))"
{
  "query": "mutation CreateOrder(\$items: [OrderItemInput!]!) { createOrder(items: \$items) { id orderNumber totalAmount status pixQrCode pixQrCodeUrl pixCopyPaste expiresAt items { productName quantity price subtotal } } }",
  "variables": {
    "items": [
      {
        "productId": "$GLOBAL_ID",
        "quantity": 2
      }
    ]
  }
}
EOF