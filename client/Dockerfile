FROM node:22-alpine

# set the working direction
WORKDIR /usr/src/app

# install app dependencies
COPY package.json ./

COPY package-lock.json ./

RUN npm ci

# add app
COPY . .