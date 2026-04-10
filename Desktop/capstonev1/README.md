# 🚀 School Management System - Capstone v1

## ✨ Features
- **Admin/Teacher Dashboard** - Responsive HTML/JS UI
- **Role-Based Auth** - JWT secure login
- **Classes & Unique Codes** - Students auto-join
- **Click Attendance** - Real-time marking
- **Smart Grading** - Auto calculate + letter grades
- **Early Warning** - Auto parent email alerts (<75%)
- **Reports/Charts** - Performance analytics

## 🛠 Quick Start (Local)

### 1. Database
```bash
# XAMPP/MySQL
mysql -u root -p < backend/sql/setup.sql
```

### 2. Backend
```bash
cd backend
cp .env.example .env  # Edit DB creds
npm install
npm run dev  # http://localhost:5000
```

### 3. Frontend
Open `frontend/index.html` (works standalone)

## 📱 API Endpoints
```
POST /api/auth/login
POST /api/classes
POST /api/attendance/:classId
POST /api/grades/:classId
GET  /api/classes/my-classes
```

## ☁️ Deployment (Railway + GitHub)

### Railway (Recommended)
1. Push to GitHub repo
2. Connect Railway → Deploy backend
3. Add MySQL plugin/DB
4. Update .env vars

### Production PM2
```bash
npm run prod
npm run pm2  # restart
```

## 📚 Test Accounts
```
admin@test.com / testpass (admin)
teacher@test.com / testpass (teacher)
```

**Fully Featured & Production Ready! 🎓**

