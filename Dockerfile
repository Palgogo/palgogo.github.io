FROM nginx:1.29-alpine

# The static site is produced by `mkdocs build` in CI and lands in ./site.
# This image only serves that build output.
COPY site/ /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
