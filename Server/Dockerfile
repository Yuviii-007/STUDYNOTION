FROM node:20-alpine

# dependencies ke liye tools
RUN apk add --no-cache python3 make g++

WORKDIR /app

# install dependencies
COPY package*.json ./
RUN npm install --production

# copy source code
COPY . .

EXPOSE 4000

# production run karega
CMD ["node", "index.js"]
