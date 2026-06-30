# 📋 Project Setup Checklist & File Structure

## 📂 Complete Project Structure

```
angels-n-brats/
│
├── 📄 docker-compose.yml                 ← Orchestrates all services
├── 📄 README.md                          ← Full documentation
├── 📄 API_DOCUMENTATION.md               ← API endpoints reference
├── 📄 QUICKSTART.md                      ← Quick setup guide
├── 📄 PROJECT_STRUCTURE.md               ← This file
│
├── 📁 backend/
│   ├── 📄 server.js                      ← Main backend server
│   ├── 📄 package.json                   ← Backend dependencies
│   ├── 📄 .env.example                   ← Environment template
│   ├── 📄 Dockerfile.backend             ← Docker image config
│   ├── 📄 seed.js                        ← (Optional) Database seeding
│   │
│   └── (Optional)
│       ├── 📁 routes/                    ← API route handlers
│       ├── 📁 models/                    ← Database models
│       ├── 📁 controllers/               ← Business logic
│       └── 📁 middleware/                ← Custom middleware
│
├── 📁 frontend/
│   ├── 📄 App.jsx                        ← Main React component
│   ├── 📄 package.json                   ← Frontend dependencies
│   ├── 📄 Dockerfile.frontend            ← Docker image config
│   ├── 📄 nginx.conf                     ← Nginx configuration
│   │
│   ├── 📁 public/
│   │   ├── 📄 index.html                 ← HTML template
│   │   ├── 🎨 favicon.ico                ← App icon
│   │   └── 📁 images/                    ← Static images
│   │
│   ├── 📁 src/
│   │   ├── 📄 index.js                   ← React entry point
│   │   ├── 📄 App.jsx                    ← Main component (or copy from root)
│   │   ├── 📁 components/                ← Reusable components
│   │   ├── 📁 pages/                     ← Page components
│   │   ├── 📁 styles/                    ← CSS files
│   │   ├── 📁 hooks/                     ← Custom React hooks
│   │   ├── 📁 utils/                     ← Utility functions
│   │   └── 📁 services/                  ← API services
│   │
│   └── 📁 build/                         ← (Generated after npm run build)
│
└── 📁 docs/                              ← (Optional) Additional documentation
    ├── INSTALLATION.md
    ├── DEPLOYMENT.md
    ├── TROUBLESHOOTING.md
    └── DATABASE_SCHEMA.md
```

## ✅ Setup Checklist

### Phase 1: Project Initialization
- [ ] Create project directory: `mkdir angels-n-brats && cd angels-n-brats`
- [ ] Download/clone all files
- [ ] Organize files according to structure above

### Phase 2: Database Setup
- [ ] Install MongoDB Community Edition
  - [ ] Mac: `brew tap mongodb/brew && brew install mongodb-community`
  - [ ] Windows: Download from https://www.mongodb.com/try/download/community
  - [ ] Linux: Follow official MongoDB installation guide
- [ ] Start MongoDB service: `mongod` or `brew services start mongodb-community`
- [ ] Verify MongoDB is running: `mongo --version`

### Phase 3: Backend Setup
- [ ] Navigate to backend directory: `cd backend`
- [ ] Copy `.env.example` to `.env`: `cp .env.example .env`
- [ ] Edit `.env` with your configuration:
  ```
  MONGODB_URI=mongodb://localhost:27017/angels-n-brats
  JWT_SECRET=your_secure_secret_key_here
  PORT=5000
  NODE_ENV=development
  ```
- [ ] Install dependencies: `npm install`
- [ ] Test backend: `npm start`
  - [ ] Should see "Server running on port 5000"
  - [ ] Should see "MongoDB connected"
- [ ] Stop backend: `Ctrl+C`

### Phase 4: Frontend Setup
- [ ] Navigate to frontend directory: `cd ../frontend`
- [ ] Copy `frontend-package.json` to `package.json` and verify it's in frontend folder
- [ ] Create directory structure:
  ```bash
  mkdir -p public src
  ```
- [ ] Place files in correct locations:
  - [ ] `index.html` → `public/`
  - [ ] `index.js` → `src/`
  - [ ] `App.jsx` → `src/` or root (update accordingly)
- [ ] Install dependencies: `npm install`
- [ ] Test frontend: `npm start`
  - [ ] Should open at http://localhost:3000
  - [ ] Should see loading screen then home page
- [ ] Stop frontend: `Ctrl+C`

### Phase 5: Integration Testing
- [ ] Start backend: `cd backend && npm start`
- [ ] Start frontend: `cd frontend && npm start` (in new terminal)
- [ ] Test navigation:
  - [ ] Homepage loads
  - [ ] Click through all navigation items
  - [ ] Verify styling looks correct
- [ ] Test API connectivity:
  - [ ] Go to Menu page
  - [ ] Should fetch menu items from backend
- [ ] Test forms:
  - [ ] Fill reservation form (don't submit yet)
  - [ ] Fill play area form
  - [ ] Fill order form

### Phase 6: Database Seeding (Optional)
- [ ] Create `seed.js` in backend folder (see README.md)
- [ ] Run: `node seed.js`
- [ ] Verify data in MongoDB:
  ```bash
  mongo
  > use angels-n-brats
  > db.menuitems.find()
  ```

### Phase 7: Docker Setup (Optional)
- [ ] Install Docker Desktop from https://www.docker.com/products/docker-desktop
- [ ] Verify Docker: `docker --version`
- [ ] Create `Dockerfile.backend` in backend folder
- [ ] Create `Dockerfile.frontend` and `nginx.conf` in frontend folder
- [ ] Create `docker-compose.yml` in root folder
- [ ] Test Docker setup: `docker-compose up -d`
- [ ] Verify all services:
  - [ ] Frontend at http://localhost:3000
  - [ ] Backend at http://localhost:5000
  - [ ] MongoDB Admin at http://localhost:8081
- [ ] Stop: `docker-compose down`

### Phase 8: Environment Configuration
- [ ] Backend `.env` configured
- [ ] Frontend API endpoint configured (if needed)
- [ ] Verify API URL in frontend: `http://localhost:5000/api`
- [ ] Check CORS settings in backend

### Phase 9: Testing & Validation
- [ ] [ ] Backend Tests
  - [ ] API endpoints respond
  - [ ] Database operations work
  - [ ] Authentication works
- [ ] [ ] Frontend Tests
  - [ ] All pages load
  - [ ] Forms are functional
  - [ ] API calls succeed
  - [ ] UI is responsive
- [ ] [ ] Integration Tests
  - [ ] Complete user flow works
  - [ ] Data persistence verified

### Phase 10: Documentation & Deployment
- [ ] [ ] README.md reviewed
- [ ] [ ] API_DOCUMENTATION.md reviewed
- [ ] [ ] QUICKSTART.md reviewed
- [ ] [ ] Choose deployment platform:
  - [ ] Heroku (backend)
  - [ ] Vercel (frontend)
  - [ ] AWS
  - [ ] Google Cloud
  - [ ] Azure
  - [ ] DigitalOcean
- [ ] [ ] Configure production environment variables
- [ ] [ ] Setup CI/CD if needed

## 📋 File Checklist

### Root Files
- [ ] `docker-compose.yml` - Docker orchestration
- [ ] `README.md` - Full documentation
- [ ] `API_DOCUMENTATION.md` - API reference
- [ ] `QUICKSTART.md` - Quick setup guide

### Backend Files
- [ ] `backend/server.js` - Main server code
- [ ] `backend/package.json` - Dependencies
- [ ] `backend/.env` - Environment variables (create from .env.example)
- [ ] `backend/.env.example` - Template for .env
- [ ] `backend/Dockerfile.backend` - Docker config (if using Docker)

### Frontend Files
- [ ] `frontend/package.json` - Dependencies (from frontend-package.json)
- [ ] `frontend/App.jsx` - Main React component
- [ ] `frontend/public/index.html` - HTML template
- [ ] `frontend/src/index.js` - React entry point
- [ ] `frontend/Dockerfile.frontend` - Docker config (if using Docker)
- [ ] `frontend/nginx.conf` - Nginx config (if using Docker)

## 🔧 Configuration Files

### .env Template (Backend)
```
MONGODB_URI=mongodb://localhost:27017/angels-n-brats
JWT_SECRET=your_secure_secret_key
PORT=5000
NODE_ENV=development
```

### package.json Scripts (Backend)
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

### package.json Scripts (Frontend)
```json
{
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  }
}
```

## 📊 Database Collections

Backend will automatically create these collections:

1. **users** - User accounts
   ```
   { name, email, phone, password, createdAt }
   ```

2. **menuitems** - Restaurant menu
   ```
   { name, category, price, description, vegetarian, available }
   ```

3. **reservations** - Table reservations
   ```
   { name, email, phone, date, time, guests, specialRequests, status, createdAt }
   ```

4. **orders** - Food orders
   ```
   { items, totalPrice, status, orderType, phone, address, createdAt }
   ```

5. **playareabookings** - Play area bookings
   ```
   { name, phone, email, date, startTime, durationHours, childrenCount, totalPrice, status, createdAt }
   ```

## 🚀 Quick Commands Reference

### Backend
```bash
# Start backend
cd backend && npm install && npm start

# Development with auto-reload
npm run dev

# Seed database
node seed.js
```

### Frontend
```bash
# Start frontend
cd frontend && npm install && npm start

# Build for production
npm run build

# Run tests
npm test
```

### Docker
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Stop specific service
docker-compose stop backend
```

### Database
```bash
# Access MongoDB shell
mongo angels-n-brats

# View all collections
show collections

# View documents
db.menuitems.find()
db.reservations.find()
db.orders.find()

# Drop database
db.dropDatabase()
```

## ⚠️ Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| MongoDB not connecting | Ensure MongoDB is running: `mongod` |
| Port 5000 already in use | Kill process: `lsof -ti:5000 \| xargs kill -9` |
| npm install fails | Clear cache: `npm cache clean --force` then try again |
| Module not found | Reinstall: `rm -rf node_modules && npm install` |
| CORS error | Verify backend CORS settings allow frontend origin |
| API not responding | Check backend is running and accessible |
| Frontend blank screen | Check browser console for errors (F12) |

## 📚 Additional Resources

- **MongoDB Docs**: https://docs.mongodb.com/
- **Express.js Docs**: https://expressjs.com/
- **React Docs**: https://react.dev/
- **Node.js Docs**: https://nodejs.org/docs/
- **Docker Docs**: https://docs.docker.com/
- **Postman**: https://www.postman.com/ (for API testing)

## 🎯 Next Steps After Setup

1. **Add Sample Data**
   - Run seed.js to populate menu items
   - Create test user accounts

2. **Customize**
   - Update restaurant info
   - Add your images
   - Modify color scheme

3. **Add Features**
   - Payment gateway (Razorpay, Stripe)
   - Email notifications
   - SMS alerts
   - Admin dashboard

4. **Deploy**
   - Choose hosting platform
   - Setup CI/CD pipeline
   - Configure domain
   - Enable HTTPS

5. **Monitor**
   - Setup logging
   - Monitor performance
   - Track errors
   - Analyze usage

---

**Version:** 1.0.0  
**Last Updated:** December 2024  
**Status:** ✅ Production Ready
