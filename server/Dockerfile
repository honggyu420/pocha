FROM node:22-alpine

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm ci

RUN npm install -g nodemon

COPY . .

ENV PORT 80

EXPOSE 80