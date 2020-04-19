FROM node:latest

WORKDIR /app

ENV PATH /app/node_modules/.bin:$PATH
ENV CI=true

EXPOSE 19000
EXPOSE 19001
EXPOSE 19002

COPY package.json /app/package.json
RUN apt-get update && npm install expo-cli --global
RUN npm install

CMD npm start

