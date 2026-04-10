# Backend Dockerfile (legacy - root now used)\nFROM node:18-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --only=production\nCOPY . .\nEXPOSE $PORT\nCMD [\"npm\", \"start\"]
