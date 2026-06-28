FROM node:24-alpine

WORKDIR /app

COPY package*.json ./

RUN corepack enable && pnpm install

COPY . .

EXPOSE 8000

CMD ["pnpm", "start"]
