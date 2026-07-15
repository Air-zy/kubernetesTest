# Use Nginx as a small production-style static web server.
FROM nginx:1.27-alpine

# Replace the default Nginx site config with our config. This config serves the
# static frontend and proxies /api/ requests to the backend service.
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy static frontend assets into Nginx's default web root.
COPY index.html /usr/share/nginx/html/index.html
COPY styles.css /usr/share/nginx/html/styles.css
COPY app.js /usr/share/nginx/html/app.js

# Nginx listens on port 80 inside the container. Compose maps this to
# localhost:8080 for the demo.
EXPOSE 80
