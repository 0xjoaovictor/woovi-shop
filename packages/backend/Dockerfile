FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies (including dev dependencies for development mode)
RUN yarn install --production=false

# Copy source code
COPY . .

# Expose port
EXPOSE 4000

# Start server directly with ts-node (transpile only, skip type checking)
CMD ["npx", "ts-node", "--transpile-only", "-r", "tsconfig-paths/register", "src/main.ts"]
