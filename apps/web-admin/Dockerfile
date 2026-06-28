FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN echo "Configure npm install quando o frontend for criado."

COPY . .

EXPOSE 5173

CMD ["sh", "-c", "echo Configure o frontend com Vite"]
