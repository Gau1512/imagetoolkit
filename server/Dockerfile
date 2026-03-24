FROM node:18-slim

# Install LibreOffice and dependencies for PDF conversion
RUN apt-get update && apt-get install -y \
    libreoffice-common \
    libreoffice-java-common \
    libreoffice-writer \
    libreoffice-impress \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

EXPOSE 5000
CMD ["node", "server.js"]
