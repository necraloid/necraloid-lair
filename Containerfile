FROM docker.io/oven/bun:1.4.5-debian AS builder
WORKDIR /app
COPY package.json tsconfig.json ./
RUN bun install --production --no-save
COPY public/ public/
COPY astro.config.mjs .
COPY keystatic.config.ts .
COPY src/ src/
RUN bun run build

FROM docker.io/node:26.13-alpine
WORKDIR /app
COPY /posts /app/posts
COPY package.json .
RUN npm install -g bun
RUN bun install --production
RUN bun install sharp
COPY --from=builder /app/dist /app/dist

# Posts should come from a volume so they survive container restarts, use absolute paths in the podman run command:
# -v "/path/to/posts:/app/posts"
# Deprecated: COPY posts/ /app/posts

# exposing all interfaces, you can scope it later
ENV HOST=0.0.0.0
ENV PORT=4334
EXPOSE 4334
CMD ["bun", "dist/server/entry.mjs"]