#!/bin/bash

curl -s -X POST http://localhost:4000/graphql \
  -H 'Content-Type: application/json' \
  -d @- <<EOF
{
  "query": "mutation Login(\$email: String!, \$password: String!) { login(email: \$email, password: \$password) { token user { id name email role } } }",
  "variables": {
    "email": "admin@woovi-shop.com",
    "password": "Admin123!@#"
  }
}
EOF