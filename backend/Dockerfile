FROM node:20

WORKDIR /app

ENV PORT=8008

COPY package.json ./
RUN npm install --include=dev

COPY . .

EXPOSE 8008

CMD ["npx", "tsx", "src/index.ts"]
