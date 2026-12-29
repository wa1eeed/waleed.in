FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY server.js ./
COPY lib ./lib
COPY public ./public
# Binary assets travel as base64 text (text-only publish path); decode
# them to the real fonts/og.png at image build. Hash-verified in tests.
RUN for f in public/fonts/*.woff2.b64 public/img/og.png.b64 public/img/nx-logo-white.png.b64; do \
      base64 -d "$f" > "${f%.b64}"; done
COPY scripts ./scripts
COPY docs ./docs
COPY README.md CHANGELOG.md ./
ENV NODE_ENV=production
ENV PORT=4173
ENV DATA_DIR=/app/data
VOLUME ["/app/data"]
EXPOSE 4173
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:${PORT}/health || exit 1
CMD ["node", "server.js"]
