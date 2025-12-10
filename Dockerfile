FROM node:20-alpine

# Install bash and MySQL client
RUN apk add --no-cache bash mysql-client

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 4000

CMD ["npm", "run", "dev"]
