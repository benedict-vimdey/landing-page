# Stage 1: Base
## Build stage
FROM node:18-alpine AS build
WORKDIR /app

# Install deps (including dev deps needed for the Vite build)
COPY package*.json ./
RUN npm ci --silent

# Copy source and build with Vite
COPY . .
ENV NODE_ENV=production
RUN npm run build

## Production stage: serve built assets using a lightweight static server
FROM node:18-alpine AS production
WORKDIR /app

# Copy build output
COPY --from=build /app/dist ./dist

# Install a lightweight static server globally
RUN npm install -g serve --silent

ENV PORT=3000
EXPOSE 3000

# Serve the built static files on port 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
