FROM node:22.12-alpine
LABEL authors="flori"

COPY . /app
WORKDIR /app

COPY --chmod=755 docker/entrypoint.sh /docker/entrypoint.sh

ENTRYPOINT ["/docker/entrypoint.sh"]