FROM node:22-slim

WORKDIR /app

ENV NODE_ENV=production \
    PORT=8080 \
    DATABASE_PATH=/data/backflip.db \
    SQLITE_JOURNAL_MODE=DELETE

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY src ./src
COPY public ./public

RUN mkdir -p /data && chown -R node:node /app /data
USER node

EXPOSE 8080

CMD ["node", "--no-warnings", "src/server.js"]
