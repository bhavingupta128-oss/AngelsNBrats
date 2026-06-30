# 🚀 Quick Start Guide - Angels n Brats

Get the full-stack application running in 5 minutes!

## ⚡ Option 1: Quick Start with Docker (Recommended)

### Prerequisites
- Docker installed (https://www.docker.com/products/docker-desktop)
- Docker Compose installed

### Step 1: Setup
```bash
# Clone/download all files and organize in this structure:
angels-n-brats/
├── docker-compose.yml
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── Dockerfile.backend
├── frontend/
│   ├── App.jsx
│   ├── package.json
│   ├── Dockerfile.frontend
│   ├── nginx.conf
│   ├── public/
│   │   └── index.html
│   └── src/
│       └── index.js

cd angels-n-brats
```

### Step 2: Run Everything
```bash
docker-compose up -d
```

### Step 3: Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **MongoDB Admin**: http://localhost:8081 (username: admin, password: admin)

### Step 4: Stop Everything
```bash
docker-compose down
```

---

## ⚡ Option 2: Manual Setup (5-10 minutes)

### Prerequisites
- Node.js v14+ (https://nodejs.org/)
- MongoDB (https://www.mongodb.com/try/download/community)
- npm or yarn

### Step 1: Start MongoDB

**Mac/Linux:**
```bash
brew services start mongodb-community
# or
mongod
```

**Windows:**
- Open MongoDB in Program Files and run mongod.exe

### Step 2: Setup Backend

```bash
# Create and navigate to backend folder
mkdir backend
cd backend

# Copy these files to backend folder:
# - server.js
# - package.json
# - .env.example

# Create .env file
cp .env.example .env

# Install dependencies
npm install

# Start the backend
npm start
```

Backend will run on `http://localhost:5000`

### Step 3: Setup Frontend (in new terminal)

```bash
# Create and navigate to frontend folder
mkdir frontend
cd frontend

# Copy these files:
# - App.jsx
# - package.json
# - public/index.html
# - src/index.js

# Rename package.json from frontend-package.json
mv frontend-package.json package.json

# Install dependencies
npm install

# Start the frontend
npm start
```

Frontend will open at `http://localhost:3000`

---

## 🧪 Testing the Application

### 1. Register a New User
- Go to http://localhost:3000
- Click "Login" button
- You'll see login form - click on register link (create one if not visible)
- Fill in details:
  - Name: John Doe
  - Email: john@example.com
  - Phone: +919876543210
  - Password: Test@123

### 2. Browse Menu
- Click "Menu" in navigation
- See all menu items
- Add items to cart
- Try different categories

### 3. Make a Reservation
- Click "Reserve Table"
- Fill in:
  - Name: Jane Smith
  - Email: jane@test.com
  - Phone: +919876543210
  - Date: Select future date
  - Time: 7:00 PM
  - Guests: 4
- Click "Confirm Reservation"

### 4. Place an Order
- Click "Order"
- Add items from menu to cart
- Select order type (Dine-in/Takeaway/Delivery)
- Add phone number
- Click "Place Order"

### 5. Book Play Area
- Click "Play Area"
- Fill in:
  - Child name: Emma
  - Phone: +919876543210
  - Email: parent@test.com
  - Date: Select future date
  - Start time: 2:00 PM
  - Duration: 2 hours
  - Children count: 2
- See pricing (₹399/hour + tax)
- Click "Confirm Booking"

---

## 📁 Project Structure

```
angels-n-brats/
│
├── backend/
│   ├── server.js                 # Main backend file
│   ├── package.json              # Backend dependencies
│   ├── .env.example              # Environment variables template
│   ├── Dockerfile.backend        # Docker configuration
│   └── seed.js                   # Optional: seed sample data
│
├── frontend/
│   ├── App.jsx                   # Main React component
│   ├── package.json              # Frontend dependencies
│   ├── Dockerfile.frontend       # Docker configuration
│   ├── nginx.conf                # Nginx configuration
│   ├── public/
│   │   ├── index.html            # HTML template
│   │   └── favicon.ico           # App icon
│   └── src/
│       └── index.js              # React entry point
│
├── docker-compose.yml            # Docker Compose configuration
├── README.md                      # Full documentation
├── API_DOCUMENTATION.md          # API endpoints documentation
└── QUICKSTART.md                 # This file
```

---

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000
# Kill the process
kill -9 <PID>

# Or use different port
PORT=5001 npm start
```

### MongoDB Connection Error
```bash
# Check if MongoDB is running
# Mac/Linux:
ps aux | grep mongod

# Windows:
tasklist | findstr mongod

# Start MongoDB if not running
mongod
```

### Frontend Can't Connect to Backend
1. Make sure backend is running on port 5000
2. Check `.env` file has correct API URL
3. Check CORS is enabled in server.js

### Module Not Found Error
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 📊 Default Admin Credentials

**MongoDB Express (Optional Admin Panel)**
- URL: http://localhost:8081
- Username: admin
- Password: admin

---

## 🎯 Common Tasks

### Reset Database
```bash
# Using MongoDB shell
mongo
> use angels-n-brats
> db.dropDatabase()
> exit
```

### Seed Sample Data
```bash
cd backend
node seed.js
```

### View API Logs
```bash
# Terminal running backend will show:
Server running on port 5000
MongoDB connected
```

### Build Frontend for Production
```bash
cd frontend
npm run build
# Creates optimized build in 'build' folder
```

---

## 🚀 Deployment Options

### Deploy Backend on Heroku
```bash
heroku create your-app-name
heroku config:set MONGODB_URI=your_mongodb_uri
git push heroku main
```

### Deploy Frontend on Vercel
```bash
cd frontend
npm install -g vercel
vercel
```

### Deploy Frontend on Netlify
```bash
cd frontend
npm run build
# Drag & drop 'build' folder to Netlify
```

---

## 📱 API Quick Reference

### User Authentication
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","phone":"9876543210","password":"test123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"test123"}'
```

### Menu
```bash
# Get all items
curl http://localhost:5000/api/menu

# Get Pizza items
curl http://localhost:5000/api/menu?category=Pizza
```

### Reservations
```bash
# Create
curl -X POST http://localhost:5000/api/reservations \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@test.com","phone":"9876543210","date":"2024-12-25","time":"19:00","guests":4}'
```

---

## 💡 Tips & Tricks

1. **Use Postman** for API testing
   - Import API_DOCUMENTATION.md
   - Set environment variables

2. **Enable Hot Reload**
   - Frontend: Already enabled with `npm start`
   - Backend: Install nodemon `npm install -g nodemon`

3. **Monitor Database**
   - Use MongoDB Express at http://localhost:8081
   - Or MongoDB Compass (GUI tool)

4. **Debug Backend**
   - Add `console.log()` statements
   - Use VSCode debugger
   - Set breakpoints with `debugger;`

5. **Performance**
   - Enable gzip compression (done in nginx.conf)
   - Use caching headers (done in nginx.conf)
   - Optimize images and assets

---

## 📞 Support

Need help?
1. Check API_DOCUMENTATION.md for endpoint details
2. Check README.md for full setup guide
3. Check Docker logs: `docker-compose logs -f`
4. Check browser console for errors (F12)

---

## 🎉 Success!

You now have a fully functional Angels n Brats application!

**Next Steps:**
1. Customize menu items
2. Add payment integration (Razorpay/Stripe)
3. Setup email notifications
4. Deploy to production
5. Monitor with analytics

Happy coding! 🚀

---

**Last Updated:** December 2024
**Estimated Setup Time:** 5-10 minutes
