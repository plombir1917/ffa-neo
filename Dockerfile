# syntax=docker/dockerfile:1

# ---------- сборка ----------
FROM node:24-bookworm-slim AS build
WORKDIR /app
ENV NUXT_TELEMETRY_DISABLED=1

# Зависимости — отдельным слоем: пересобираются только при изменении lock-файла.
# --ignore-scripts отключает postinstall `nuxt prepare`: исходников на этом шаге ещё нет,
# а `nuxt build` готовит типы сам.
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts \
    # ...но sharp без install-скрипта остаётся без нативного бинарника. Важен вложенный
    # sharp 0.32 из ipx (@nuxt/image) — именно он идёт в .output и режет картинки в проде.
    && npm rebuild sharp

COPY . .
RUN npm run build

# ---------- рантайм ----------
FROM node:24-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    NUXT_TELEMETRY_DISABLED=1 \
    HOST=0.0.0.0 \
    PORT=3000

# .output самодостаточен: nitro кладёт внутрь и sharp с нативным бинарником
COPY --from=build /app/.output ./.output

USER node
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", ".output/server/index.mjs"]
