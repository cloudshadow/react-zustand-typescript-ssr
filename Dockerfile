# --- deps (all, for building) -------------------------------------------------
FROM oven/bun:1.3-alpine AS deps
WORKDIR /app
COPY package.json bun.lock .npmrc* ./
RUN bun install --frozen-lockfile

# --- build -------------------------------------------------------------------
FROM oven/bun:1.3-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN bun run build

# --- production deps only ----------------------------------------------------
FROM oven/bun:1.3-alpine AS prod-deps
WORKDIR /app
COPY package.json bun.lock .npmrc* ./
RUN bun install --frozen-lockfile --production

# --- runtime -----------------------------------------------------------------
# D19: Bun handles package management, but the SSR runtime stays Node
# (react-router-serve). D2/P23 require Node >= 22.22.0.
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
COPY package.json ./
COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=build /app/build ./build
EXPOSE 3000
# NOTE: use `npm run start` (not `bun test`-style shortcuts) so react-router-serve
# runs on Node. See D19 for the `bun test` vs `bun run vitest` pitfall.
CMD ["npm", "run", "start"]
