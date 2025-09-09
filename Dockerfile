FROM node:20-bullseye-slim

WORKDIR /app

# kopier package.json
COPY app/package*.json ./

RUN npm install --omit=dev --no-audit --no-fund

# kopier app
COPY app/. .

# sikrer at den bruker rett port
EXPOSE 80


# startter server
CMD ["node", "index.js"]
