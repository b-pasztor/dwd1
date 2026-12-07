FROM node:24-alpine

WORKDIR /myapp

RUN npm install -g serve

COPY package*.json ./
RUN npm ci
COPY . .

ARG VITE_APP_VERSION=dev
ENV VITE_APP_VERSION=$VITE_APP_VERSION
RUN npm run build

EXPOSE 3000

CMD [ "serve", "-s", "-l", "3000", "dist" ]
