# PART 1: build the website with Node
FROM node:22-alpine AS build
WORKDIR /app

# Copy the package list first, so Docker can reuse the installed packages next time
COPY package.json package-lock.json ./
RUN npm ci

# Copy the website code and build it (creates /app/dist)
COPY . .
RUN npm run build

# PART 2: a small image with only Nginx and the finished website
FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
