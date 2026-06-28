# Build Stage
FROM node:24-alpine AS build

WORKDIR /app

# Pass build arguments
ARG VITE_BASE_API_URL
ENV VITE_BASE_API_URL=$VITE_BASE_API_URL

COPY package*.json ./
RUN corepack enable && pnpm install

COPY . .
RUN pnpm build

# Production Stage
FROM node:24-alpine

WORKDIR /app
RUN npm install -g serve

COPY --from=build /app/dist ./dist

EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]

#Production Stage
# FROM nginx:alpine as production-stage

# COPY --from=build-stage /app/dist /usr/share/nginx/html

# EXPOSE 3000

# CMD ["nginx", "-g", "daemon off;"]
