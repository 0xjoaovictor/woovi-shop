# Woovi Shop

<a href="https://youtu.be/g3vBOLNNzu8" target="_blank">
  <img src="https://img.youtube.com/vi/g3vBOLNNzu8/maxresdefault.jpg" alt="Watch the demo" width="100%">
</a>

> Click the image above to watch the full demo of Woovi Shop in action.

Full-stack e-commerce application built with the Woovi stack, featuring PIX payments via the Woovi platform.

## Stack

**Backend:** Node.js 20+, TypeScript, Koa.js, GraphQL (Relay spec), MongoDB, Redis, JWT<br>
**Frontend:** React 18, TypeScript, Relay, Styled Components, Recoil, Vite<br>
**Infrastructure:** Docker, Docker Compose, Yarn Workspaces

## Project Structure

```
woovi-shop/
├── packages/
│   ├── backend/          # Koa.js + GraphQL API
│   ├── frontend/         # React + Relay UI
│   └── shared/           # Shared types and utilities
├── docker-compose.yml    # Container orchestration
└── package.json          # Workspace configuration
```

## Features

- Product CRUD with admin dashboard
- JWT authentication with role-based access control (Admin/Customer)
- Guest and authenticated checkout
- Shopping cart with localStorage persistence
- PIX payment integration via Woovi
- Order history with status tracking
- Relay cursor-based pagination
- Rate limiting, CORS, helmet headers, bcrypt hashing, account lockout

## Quick Start

### Prerequisites
- Docker and Docker Compose
- Woovi API credentials from https://app.woovi.com.br

### Installation

1. Clone and enter the repository:
```bash
git clone <repo-url>
cd woovi-shop
```

2. Configure environment variables:
```bash
cp packages/backend/.env.example packages/backend/.env
```

3. Add your Woovi credentials to `packages/backend/.env`:
```env
WOOVI_APP_ID=your-app-id-from-woovi
WEBHOOK_SECRET=your-webhook-secret
```

4. Start with Docker:
```bash
docker compose up -d
```

5. Seed the database:
```bash
docker compose exec backend yarn seed
```

### Access Points
- Frontend: http://localhost:3000
- Backend API: http://localhost:4000/graphql
- Health Check: http://localhost:4000/health

### Default Credentials
After seeding:
- **Admin:** admin@woovi-shop.com / Admin123!@#
- **Customer:** customer@example.com / Customer123!@#

## API

The API follows Relay specifications with cursor-based pagination.

### Authentication
```graphql
mutation Login($email: String!, $password: String!) {
  login(email: $email, password: $password) {
    token
    user { id email role }
  }
}
```

### Products
```graphql
query Products($first: Int!, $after: String) {
  products(first: $first, after: $after) {
    edges {
      node { id name price stock }
      cursor
    }
    pageInfo { hasNextPage endCursor }
  }
}
```

### Orders
```graphql
mutation CreateOrder($items: [OrderItemInput!]!) {
  createOrder(items: $items) {
    id orderNumber totalAmount pixQrCode pixCopyPaste
  }
}

mutation CreateGuestOrder(
  $items: [OrderItemInput!]!
  $guestEmail: String!
  $guestName: String!
) {
  createGuestOrder(items: $items, guestEmail: $guestEmail, guestName: $guestName) {
    id orderNumber pixQrCode
  }
}
```

## PIX Payment Flow

1. Customer creates order
2. Backend generates PIX charge via Woovi API
3. QR code and PIX key returned to frontend
4. Customer pays using any PIX-enabled bank app
5. Woovi sends webhook to `/webhooks/woovi`
6. Order status updated to PAID

Webhook events handled:
- `OPENPIX:CHARGE_COMPLETED` — Payment confirmed
- `OPENPIX:CHARGE_EXPIRED` — Payment expired, stock restored

## Local Development (Without Docker)

1. Start MongoDB and Redis locally

2. Install dependencies and run:
```bash
yarn install
yarn dev
```

This starts both backend (port 4000) and frontend (port 3000).

### Testing
```bash
yarn test
```

## Environment Variables

Create `packages/backend/.env`:

```env
PORT=4000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/woovi-shop
REDIS_HOST=localhost
REDIS_PORT=6379
JWT_SECRET=your-jwt-secret
JWT_EXPIRES_IN=7d
WOOVI_APP_ID=your-woovi-app-id
WOOVI_API_URL=https://api.woovi.com
WEBHOOK_SECRET=your-webhook-secret
BCRYPT_ROUNDS=10
MAX_LOGIN_ATTEMPTS=5
LOCKOUT_DURATION=900000
RATE_LIMIT_WINDOW=60000
RATE_LIMIT_MAX_REQUESTS=100
CORS_ORIGIN=http://localhost:3000
```
