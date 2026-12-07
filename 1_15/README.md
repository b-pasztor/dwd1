# About me

A small about page built with Vite and served with `serve`.
I made it as homework for the DevOps with Docker course by the University of Helsinki.

Image on Docker Hub: https://hub.docker.com/r/balazspasztor/about-me

## Run

```
docker run -p 3000:3000 balazspasztor/about-me
```

Then open http://localhost:3000.

## Build

From this folder:

```
docker build --build-arg VITE_APP_VERSION=1.0.0 -t about-me:1.0.0 .
docker run -p 3000:3000 about-me:1.0.0
```

`VITE_APP_VERSION` is a build argument. Vite bakes it into the page during `npm run build`, so it has to be given at build time, not at `docker run`. Without it the page shows `dev`. The build time is added automatically.

## Run without Docker

```
npm install
npm run dev
```
