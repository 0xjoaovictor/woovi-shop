FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies (including dev dependencies)
RUN yarn install --production=false

# Copy source code
COPY . .

# Expose port
EXPOSE 3000

# Start dev server directly with node
CMD ["node", "/app/node_modules/vite/bin/vite.js", "--host"]
