FROM docker.io/oven/bun:1.4.5-debian AS builder
WORKDIR /app
COPY package.json tsconfig.json ./
RUN bun install --production --no-save
COPY public/ public/
COPY astro.config.mjs .
COPY keystatic.config.ts .
COPY src/ src/
RUN bun run build

# A word on this image, for some reason the sharp dependency relies heavily on Node.js despite creating this project with bun from scratch
# This is a bug from the library, I've already opened a pull request in its repository to support bun runtime natively
# until someone attends that issue, this image will be around 0.9GB, peak web development experience.
FROM docker.io/node:26.13-alpine
WORKDIR /app
# Create posts directory, otherwise Keystatic will fail to run
COPY /posts /app/posts
COPY package.json .
RUN npm install -g bun
RUN bun install --production
RUN bun install sharp
COPY --from=builder /app/dist /app/dist

# Posts should come from a volume in your host so they survive container restarts, use absolute paths in the podman run command:
# -v "/path/to/posts:/app/posts"

# exposing all interfaces inside the container, you can scope it later
ENV HOST=0.0.0.0
ENV PORT=4334
EXPOSE 4334
CMD ["bun", "dist/server/entry.mjs"]