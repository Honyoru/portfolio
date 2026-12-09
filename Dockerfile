# ---- Dependencies ----
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# ---- Dev (hot reload) ----
# Le code source n'est pas copié : il est monté depuis l'hôte (voir compose.yaml)
FROM node:22-alpine AS dev
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps --chown=node:node /app/node_modules ./node_modules
RUN mkdir .next && chown node:node /app /app/.next
USER node
EXPOSE 3000
CMD ["npx", "next", "dev", "--turbopack", "-H", "0.0.0.0"]

# ---- Build ----
FROM node:22-alpine AS builder
WORKDIR /app
# Variable publique injectée dans le bundle au moment du build
ARG NEXT_PUBLIC_SITE_URL=http://localhost:3000
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ---- Run ----
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/content ./content
USER node
EXPOSE 3000
CMD ["npm", "start"]
