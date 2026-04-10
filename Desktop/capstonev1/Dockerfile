FROM node:18-alpine

WORKDIR /app/backend

# Copy package files
COPY backend/package*.json .

# Install production dependencies
RUN npm ci --only=production && npm cache clean --force

# Copy application code
COPY backend/ .

# Create non-root user (Render requirement)
RUN addgroup -g 1001 -S nodejs && \
    adduser -S arnel -u 1001 && \
    chown -R arnel:nodejs /app

USER arnel

# Expose the port Render assigns
EXPOSE $PORT

CMD [\"npm\", \"start\"]
