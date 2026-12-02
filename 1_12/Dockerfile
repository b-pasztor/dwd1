FROM ubuntu:24.04

WORKDIR /usr/src/app

RUN <<EOF
apt-get update
apt-get install -y curl
curl -sL https://deb.nodesource.com/setup_16.x | bash
apt-get install -y nodejs
EOF

RUN npm install -g serve

COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build


EXPOSE 5001
CMD [ "serve", "-s", "-l", "5001", "build" ]
