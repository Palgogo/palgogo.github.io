FROM nginx:1.29-alpine

# The static site is produced by `pnpm run build` in CI and lands in ./dist.
# This image only serves that build output.
COPY dist/ /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
