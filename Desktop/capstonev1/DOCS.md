# School Management System - Capstone v1

## System Architecture

```
Frontend (HTML/CSS/JS)
    ↓ API calls
Backend (Node.js/Express + MySQL)
    ↓ Queries
MySQL Database (users/students/classes/attendance/grades)
SMTP (Nodemailer for parent notifications)
```

**Tech Stack:**
- **Frontend:** HTML5/CSS3/JS (Tailwind, responsive)
- **Backend:** Node.js, Express.js, MySQL2
- **Auth:** JWT + bcrypt
- **Email:** Nodemailer
- **Deployment:** PM2/Docker/Heroku + RDS

## API Documentation

**Base URL:** `http://localhost:5000/api`

### Auth
- `POST /auth/register` `{email, password, role(admin/teacher), name}`
- `POST /auth/login` `{email, password}` → `{token, user}`
- `GET /auth/profile` `Authorization: Bearer TOKEN`

### Classes
- `POST /classes` `{code, name}` (teacher only)
- `GET /classes/my-classes` (teacher)
- `GET /classes/:id` (class + students)

**Headers:** `Authorization: Bearer <token>`, `Content-Type: application/json`

## User Manuals

### Admin
1. Login (admin@test.com/testpass after SQL setup)
2. Dashboard → Manage users/classes
3. View reports/charts/notifications

### Teacher
1. Login (teacher@test.com/testpass)
2. Dashboard → My Classes
3. Add students to class via unique code
4. Mark attendance (click)
5. Enter grades → Auto calculate weight
6. View early warning alerts → Send parent email

## Deployment Guide

### Production
1. **DB:** AWS RDS MySQL or Railway
2. **Backend:** 
   ```
   git clone repo
   cp .env.example .env  # Update DB creds
   npm install
   npm run build  # if needed
   pm2 start ecosystem.config.js
   ```
3. **Frontend:** Static host (Netlify/Vercel)
4. **Domain:** nginx reverse proxy + SSL

### Docker
```dockerfile
# docker-compose.yml
services:
  mysql:
    image: mysql:8
  app:
    build: .
    ports: ["5000:5000"]
    env_file: .env
```

**Test:** `npm test` (add jest later)

QR Code generation for class codes & charts (Chart.js frontend) ready for expansion.

