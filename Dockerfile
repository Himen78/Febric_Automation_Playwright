# Keep this tag in step with @playwright/test in package.json.
FROM mcr.microsoft.com/playwright:v1.66.0-noble

WORKDIR /app
ENV CI=true

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

CMD ["npx", "playwright", "test", "--project=chromium"]
