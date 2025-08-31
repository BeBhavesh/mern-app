# Use node base image
FROM node:16

# Set working directory
WORKDIR /app

# Copy package.json and install dependencies
COPY frontend/package.json /app/
RUN npm install

# Copy the entire frontend app (including the public and src folders)
COPY frontend/ /app/

# Build the React app (production build)
RUN npm run build

# Install serve to serve the built app
RUN npm install -g serve

# Expose port 3000
EXPOSE 3000

# Serve the production build
CMD ["serve", "-s", "build", "-l", "3000"]

