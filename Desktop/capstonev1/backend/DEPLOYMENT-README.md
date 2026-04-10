# Production Deployment Complete Guide

## Environment Variables (Copy to Render/Railway)

### Database (from Postgres service)
```
DB_HOST=your_host.render.com
DB_USER=your_user  
DB_PASS=your_password
DB_NAME=your_database
```

### JWT (Generated)
```
JWT_SECRET=UZek96i5MFmeRr+E9+NnPp1sLg1MlgYZI5uObqasP48=
```

### Email (Gmail App Password)
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your@gmail.com
SMTP_PASS=abcd efgh ijkl mnop  # 16-char App Password
```

## Render Deploy Steps
1. render.com → New → Web Service → GitHub repo
2. Settings → Runtime: **Docker**
3. Paste env vars above
4. New → PostgreSQL → Copy External URL → parse vars
5. Deploy → Live!

## Test
```
POST /api/auth/login:
{ \"email\": \"admin@test.com\", \"password\": \"testpass\" }
```

**Ready!** 🚀
