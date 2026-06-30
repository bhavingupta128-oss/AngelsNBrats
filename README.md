# Angels n Brats - Full Stack Application

A complete web application for a family-friendly cafe with play area, featuring reservations, food ordering, and play area bookings.

## 🏗️ Architecture Overview

```
Frontend (React)
    ↓
API (Express.js + Node.js)
    ↓
Database (MongoDB)
```

## 📋 Features

### For Customers:
- **Browse Menu** - View all available dishes with categories
- **Make Reservations** - Book a table with specific date/time and guest count
- **Place Orders** - Dine-in, Takeaway, or Delivery options
- **Book Play Area** - Reserve the kids play area with duration selection
- **User Authentication** - Create account and track orders

### For Admin (Backend):
- Manage menu items
- Track reservations
- Monitor orders
- View play area bookings
- Analytics and statistics

## 🛠️ Tech Stack

### Frontend:
- React 18
- Modern CSS (Flexbox, Grid)
- Fetch API for HTTP requests

### Backend:
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- Bcrypt for password hashing

### Database:
- MongoDB (Local or Cloud - MongoDB Atlas)

## 📦 Installation & Setup

### Prerequisites:
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn
- Git

### Step 1: Clone/Download the Project
```bash
# Create project directory
mkdir angels-n-brats
cd angels-n-brats
```

### Step 2: Setup MongoDB

**Option A: Local MongoDB**
```bash
# Install MongoDB Community Edition
# Visit: https://www.mongodb.com/try/download/community

# Start MongoDB
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get your connection string
5. Save it for later use

### Step 3: Setup Backend

```bash
# Create backend folder
mkdir backend
cd backend

# Copy the following files here:
# - server.js
# - package.json
# - .env.example

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your settings
# For local MongoDB:
# MONGODB_URI=mongodb://localhost:27017/angels-n-brats
# For MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/angels-n-brats

# Start the server
npm start
# or for development with auto-reload:
npm run dev
```

The backend will run on `http://localhost:5000`

### Step 4: Setup Frontend

```bash
# In a new terminal, create frontend folder
mkdir frontend
cd frontend

# Copy the following files:
# - App.jsx
# - package.json (rename from frontend-package.json)
# - public/index.html (create it)
# - src/index.js (create it)

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will open at `http://localhost:3000`

### Step 5: Seed Initial Data (Optional)

Create a file `seed.js` in the backend folder:

```javascript
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const menuSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  description: String,
  vegetarian: Boolean
});

const MenuItem = mongoose.model('MenuItem', menuSchema);

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    const items = [
      { name: 'Margherita Pizza', category: 'Pizza', price: 299, description: 'Classic pizza with fresh tomatoes', vegetarian: true },
      { name: 'Lamb Burger', category: 'Burger', price: 349, description: 'Tender lamb patty with fresh vegetables', vegetarian: false },
      { name: 'Caesar Salad', category: 'Salad', price: 249, description: 'Crispy lettuce with parmesan', vegetarian: true },
      { name: 'Cappuccino', category: 'Beverage', price: 149, description: 'Rich and creamy coffee', vegetarian: true },
      { name: 'Chocolate Cake', category: 'Dessert', price: 199, description: 'Delicious chocolate cake', vegetarian: true },
    ];
    
    await MenuItem.insertMany(items);
    console.log('Data seeded successfully');
    process.exit(0);
  })
  .catch(err => console.log(err));
```

Run it:
```bash
node seed.js
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Menu
- `GET /api/menu` - Get all menu items
- `GET /api/menu?category=Pizza` - Get items by category
- `GET /api/menu/:id` - Get single menu item
- `POST /api/menu` - Add menu item (admin)

### Reservations
- `POST /api/reservations` - Create reservation
- `GET /api/reservations` - Get user's reservations (auth required)
- `GET /api/reservations/:id` - Get reservation details
- `PUT /api/reservations/:id` - Update reservation

### Orders
- `POST /api/orders` - Place an order
- `GET /api/orders` - Get user's orders (auth required)
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id` - Update order status

### Play Area Bookings
- `POST /api/play-area-bookings` - Create booking
- `GET /api/play-area-bookings` - Get user's bookings (auth required)
- `GET /api/play-area-bookings/:id` - Get booking details

### Statistics
- `GET /api/stats` - Get cafe statistics

## 📝 Request/Response Examples

### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "secure123"
}
```

### Create Reservation
```bash
POST /api/reservations
Content-Type: application/json

{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "9876543210",
  "date": "2024-12-25T19:00:00Z",
  "time": "19:00",
  "guests": 4,
  "specialRequests": "High chair for baby"
}
```

### Place Order
```bash
POST /api/orders
Content-Type: application/json

{
  "items": [
    {
      "menuItemId": "507f1f77bcf86cd799439011",
      "quantity": 2,
      "price": 299
    }
  ],
  "totalPrice": 598,
  "orderType": "dine-in",
  "phone": "9876543210"
}
```

### Book Play Area
```bash
POST /api/play-area-bookings
Content-Type: application/json

{
  "name": "Emma",
  "phone": "9876543210",
  "email": "parent@example.com",
  "date": "2024-12-25T14:00:00Z",
  "startTime": "14:00",
  "durationHours": 2,
  "childrenCount": 2,
  "totalPrice": 798
}
```

## 🚀 Deployment

### Deploy Backend (Heroku Example)
```bash
cd backend
heroku create your-app-name
heroku config:set MONGODB_URI=your_mongodb_uri
git push heroku main
```

### Deploy Frontend (Vercel Example)
```bash
cd frontend
npm install -g vercel
vercel
# Follow the prompts
```

Or use Netlify:
```bash
npm run build
# Drag and drop the 'build' folder to Netlify
```

## 🔐 Security Considerations

1. **Environment Variables**: Never commit `.env` file to version control
2. **Password Hashing**: All passwords are hashed using bcrypt
3. **JWT Tokens**: Implement token refresh mechanism in production
4. **CORS**: Configure CORS properly for production domain
5. **Rate Limiting**: Implement rate limiting for API endpoints
6. **Input Validation**: Validate all user inputs server-side

## 📊 Database Schema

### Users
```
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  phone: String,
  password: String (hashed),
  createdAt: Date
}
```

### MenuItems
```
{
  _id: ObjectId,
  name: String,
  category: String,
  price: Number,
  description: String,
  vegetarian: Boolean,
  image: String,
  available: Boolean
}
```

### Reservations
```
{
  _id: ObjectId,
  userId: ObjectId,
  name: String,
  email: String,
  phone: String,
  date: Date,
  time: String,
  guests: Number,
  specialRequests: String,
  status: String (pending/confirmed/cancelled),
  createdAt: Date
}
```

### Orders
```
{
  _id: ObjectId,
  userId: ObjectId,
  items: Array,
  totalPrice: Number,
  status: String,
  orderType: String (dine-in/takeaway/delivery),
  phone: String,
  address: String,
  createdAt: Date
}
```

### PlayAreaBookings
```
{
  _id: ObjectId,
  userId: ObjectId,
  name: String,
  phone: String,
  email: String,
  date: Date,
  startTime: String,
  durationHours: Number,
  childrenCount: Number,
  totalPrice: Number,
  status: String,
  createdAt: Date
}
```

## 🐛 Troubleshooting

### MongoDB Connection Error
```bash
# Check if MongoDB is running
# Mac/Linux: mongod
# Windows: mongod (in MongoDB installation directory)

# Or check MongoDB Atlas connection string
# Make sure IP whitelist includes your machine
```

### CORS Error
```javascript
// Update server.js
app.use(cors({
  origin: 'http://localhost:3000', // or your frontend URL
  credentials: true
}));
```

### Port Already in Use
```bash
# Find and kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or use different port
PORT=5001 npm start
```

## 📞 Support Information

**Angels n Brats**
- Location: Shop 227, Good Earth City Centre, Sector 50, Gurgaum
- Phone: +91 9321 085516
- Hours: 12:00 PM - 10:00 PM
- Play Area: 12:00 PM - 9:00 PM

## 📄 License

MIT License - Feel free to use for personal and commercial projects

## 🎯 Future Enhancements

- [ ] Payment gateway integration (Razorpay, Stripe)
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Admin dashboard
- [ ] Customer reviews and ratings
- [ ] Loyalty program
- [ ] Real-time order tracking
- [ ] Mobile app (React Native)
- [ ] Search and filtering
- [ ] Push notifications

---

**Built with ❤️ for Angels n Brats Cafe**
