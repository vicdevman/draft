# Build from the repository root:  docker compose -f docker-compose.worker.yml up -d --build
FROM node:22-alpine
WORKDIR /app
RUN npm install -g pnpm@12.11.2

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --prod --frozen-lockfile

COPY tsconfig.json ./
COPY shared ./shared
COPY worker ./worker

ENV NODE_ENV=production
ENV PORT=8787
USER node
HEALTHCHECK --interval=60s --timeout=5s CMD wget -qO- http://127.0.0.1:8787/health || exit 1
CMD ["node_modules/.bin/tsx", "worker/index.ts"]
