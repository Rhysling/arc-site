# syntax=docker/dockerfile:1

# ---- Build ----
FROM node:24-slim AS build
WORKDIR /app

COPY package.json package-lock.json .npmrc ./
RUN npm ci

COPY . .
RUN npm run build

# ---- Run ----
# adapter-node bundles everything the server needs into build/, and the app has no
# runtime dependencies, so node_modules is not copied.
FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production

COPY --from=build /app/package.json ./
COPY --from=build /app/build ./build
COPY --from=build /app/server.js ./

USER node
EXPOSE 3000
CMD ["node", "server.js"]
