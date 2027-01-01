# syntax=docker/dockerfile:1

FROM node:24-alpine AS base
WORKDIR /app
ENV PNPM_HOME=/pnpm PATH=/pnpm:$PATH NEXT_TELEMETRY_DISABLED=1
RUN corepack enable

FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    --mount=type=secret,id=npm_token,env=NPM_TOKEN,required=true \
    printf '//npm.pkg.github.com/:_authToken=%s\n' "$NPM_TOKEN" > /root/.npmrc && \
    pnpm install --frozen-lockfile --store-dir /pnpm/store; \
    status=$?; rm -f /root/.npmrc; exit $status

# No env needed here: content and settings are read at run time.
FROM deps AS builder
COPY . .
# The base image is Alpine (musl): drop the glibc build of sharp, which is traced too.
RUN pnpm build && rm -rf .next/standalone/node_modules/.pnpm/@img+sharp*-linux-*

FROM node:24-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
USER node
EXPOSE 3000
CMD ["node", "server.js"]
