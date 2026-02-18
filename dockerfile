FROM node:20

WORKDIR /usr/src/app

COPY backend/ package*.json ./

RUN npm install

COPY backend/. .

COPY frontend/. ./frontend

CMD [ "node", "server.js" ]