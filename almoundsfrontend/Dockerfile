FROM node:13

WORKDIR /app

ENV PATH /app/node_modules/.bin:$PATH
ENV CI=true

EXPOSE 19000
EXPOSE 19001
EXPOSE 19002

COPY package.json /app/package.json
RUN apt-get update && npm install -g expo-cli
RUN npm install

CMD npm start

