FROM node:18-alpine

WORKDIR /app

COPY package.json package-lock.json* ./

RUN npm ci --silent

COPY . .

RUN npx prisma generate

EXPOSE 4000

CMD ["node", "-r", "dotenv/config", "src/index.js"]
