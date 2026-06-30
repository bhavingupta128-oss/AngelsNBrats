# Angels n Brats - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
Include JWT token in Authorization header:
```
Authorization: Bearer <token>
```

---

## 🔐 Authentication Endpoints

### Register User
**Endpoint:** `POST /auth/register`

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+919876543210",
  "password": "SecurePassword123"
}
```

**Response (201):**
```json
{
  "message": "User registered successfully"
}
```

**Error (500):**
```json
{
  "error": "Email already exists"
}
```

---

### Login User
**Endpoint:** `POST /auth/login`

**Request:**
```json
{
  "email": "john@example.com",
  "password": "SecurePassword123"
}
```

**Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error (400):**
```json
{
  "error": "Invalid credentials"
}
```

---

## 🍽️ Menu Endpoints

### Get All Menu Items
**Endpoint:** `GET /menu`

**Query Parameters:**
- `category` (optional): Filter by category (Pizza, Burger, Salad, Beverage, Dessert)

**Example:** `GET /menu?category=Pizza`

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Margherita Pizza",
    "category": "Pizza",
    "price": 299,
    "description": "Classic pizza with fresh tomatoes",
    "vegetarian": true,
    "available": true
  },
  {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Pepperoni Pizza",
    "category": "Pizza",
    "price": 349,
    "description": "Pizza with pepperoni and cheese",
    "vegetarian": false,
    "available": true
  }
]
```

---

### Get Single Menu Item
**Endpoint:** `GET /menu/:id`

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Margherita Pizza",
  "category": "Pizza",
  "price": 299,
  "description": "Classic pizza with fresh tomatoes",
  "vegetarian": true,
  "available": true
}
```

**Error (404):**
```json
{
  "error": "Menu item not found"
}
```

---

### Add Menu Item (Admin)
**Endpoint:** `POST /menu`

**Request:**
```json
{
  "name": "Paneer Pizza",
  "category": "Pizza",
  "price": 329,
  "description": "Pizza with fresh paneer cheese",
  "vegetarian": true,
  "available": true
}
```

**Response (201):**
```json
{
  "_id": "507f1f77bcf86cd799439013",
  "name": "Paneer Pizza",
  "category": "Pizza",
  "price": 329,
  "description": "Pizza with fresh paneer cheese",
  "vegetarian": true,
  "available": true
}
```

---

## 📅 Reservation Endpoints

### Create Reservation
**Endpoint:** `POST /reservations`

**Request:**
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+919876543210",
  "date": "2024-12-25T19:00:00Z",
  "time": "19:00",
  "guests": 4,
  "specialRequests": "Vegetarian options needed"
}
```

**Response (201):**
```json
{
  "_id": "607f1f77bcf86cd799439014",
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+919876543210",
  "date": "2024-12-25T19:00:00Z",
  "time": "19:00",
  "guests": 4,
  "specialRequests": "Vegetarian options needed",
  "status": "pending",
  "createdAt": "2024-12-24T10:30:00Z"
}
```

---

### Get User Reservations
**Endpoint:** `GET /reservations`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
[
  {
    "_id": "607f1f77bcf86cd799439014",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "phone": "+919876543210",
    "date": "2024-12-25T19:00:00Z",
    "time": "19:00",
    "guests": 4,
    "specialRequests": "Vegetarian options needed",
    "status": "pending",
    "createdAt": "2024-12-24T10:30:00Z"
  }
]
```

---

### Get Reservation Details
**Endpoint:** `GET /reservations/:id`

**Response (200):**
```json
{
  "_id": "607f1f77bcf86cd799439014",
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+919876543210",
  "date": "2024-12-25T19:00:00Z",
  "time": "19:00",
  "guests": 4,
  "specialRequests": "Vegetarian options needed",
  "status": "pending",
  "createdAt": "2024-12-24T10:30:00Z"
}
```

---

### Update Reservation
**Endpoint:** `PUT /reservations/:id`

**Request:**
```json
{
  "status": "confirmed",
  "guests": 5
}
```

**Response (200):**
```json
{
  "_id": "607f1f77bcf86cd799439014",
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+919876543210",
  "date": "2024-12-25T19:00:00Z",
  "time": "19:00",
  "guests": 5,
  "specialRequests": "Vegetarian options needed",
  "status": "confirmed",
  "createdAt": "2024-12-24T10:30:00Z"
}
```

---

## 🛒 Order Endpoints

### Place Order
**Endpoint:** `POST /orders`

**Request:**
```json
{
  "items": [
    {
      "menuItemId": "507f1f77bcf86cd799439011",
      "quantity": 2,
      "price": 299
    },
    {
      "menuItemId": "507f1f77bcf86cd799439015",
      "quantity": 1,
      "price": 149
    }
  ],
  "totalPrice": 747,
  "orderType": "dine-in",
  "phone": "+919876543210",
  "address": ""
}
```

**Response (201):**
```json
{
  "_id": "607f1f77bcf86cd799439016",
  "items": [
    {
      "menuItemId": "507f1f77bcf86cd799439011",
      "quantity": 2,
      "price": 299
    },
    {
      "menuItemId": "507f1f77bcf86cd799439015",
      "quantity": 1,
      "price": 149
    }
  ],
  "totalPrice": 747,
  "status": "pending",
  "orderType": "dine-in",
  "phone": "+919876543210",
  "createdAt": "2024-12-24T11:00:00Z"
}
```

---

### Get User Orders
**Endpoint:** `GET /orders`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
[
  {
    "_id": "607f1f77bcf86cd799439016",
    "items": [...],
    "totalPrice": 747,
    "status": "preparing",
    "orderType": "dine-in",
    "createdAt": "2024-12-24T11:00:00Z"
  }
]
```

---

### Get Order Details
**Endpoint:** `GET /orders/:id`

**Response (200):**
```json
{
  "_id": "607f1f77bcf86cd799439016",
  "items": [
    {
      "menuItemId": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Margherita Pizza",
        "price": 299
      },
      "quantity": 2,
      "price": 299
    }
  ],
  "totalPrice": 747,
  "status": "ready",
  "orderType": "dine-in",
  "phone": "+919876543210",
  "createdAt": "2024-12-24T11:00:00Z"
}
```

---

### Update Order Status
**Endpoint:** `PUT /orders/:id`

**Request:**
```json
{
  "status": "delivered"
}
```

**Response (200):**
```json
{
  "_id": "607f1f77bcf86cd799439016",
  "items": [...],
  "totalPrice": 747,
  "status": "delivered",
  "orderType": "dine-in",
  "createdAt": "2024-12-24T11:00:00Z"
}
```

---

## 🎪 Play Area Booking Endpoints

### Create Play Area Booking
**Endpoint:** `POST /play-area-bookings`

**Request:**
```json
{
  "name": "Emma",
  "phone": "+919876543210",
  "email": "parent@example.com",
  "date": "2024-12-25T14:00:00Z",
  "startTime": "14:00",
  "durationHours": 2,
  "childrenCount": 2,
  "totalPrice": 798
}
```

**Response (201):**
```json
{
  "_id": "607f1f77bcf86cd799439017",
  "name": "Emma",
  "phone": "+919876543210",
  "email": "parent@example.com",
  "date": "2024-12-25T14:00:00Z",
  "startTime": "14:00",
  "durationHours": 2,
  "childrenCount": 2,
  "totalPrice": 798,
  "status": "pending",
  "createdAt": "2024-12-24T12:00:00Z"
}
```

---

### Get User Play Area Bookings
**Endpoint:** `GET /play-area-bookings`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
[
  {
    "_id": "607f1f77bcf86cd799439017",
    "name": "Emma",
    "phone": "+919876543210",
    "email": "parent@example.com",
    "date": "2024-12-25T14:00:00Z",
    "startTime": "14:00",
    "durationHours": 2,
    "childrenCount": 2,
    "totalPrice": 798,
    "status": "confirmed",
    "createdAt": "2024-12-24T12:00:00Z"
  }
]
```

---

### Get Booking Details
**Endpoint:** `GET /play-area-bookings/:id`

**Response (200):**
```json
{
  "_id": "607f1f77bcf86cd799439017",
  "name": "Emma",
  "phone": "+919876543210",
  "email": "parent@example.com",
  "date": "2024-12-25T14:00:00Z",
  "startTime": "14:00",
  "durationHours": 2,
  "childrenCount": 2,
  "totalPrice": 798,
  "status": "confirmed",
  "createdAt": "2024-12-24T12:00:00Z"
}
```

---

## 📊 Statistics Endpoint

### Get Cafe Statistics
**Endpoint:** `GET /stats`

**Response (200):**
```json
{
  "totalReservations": 156,
  "totalOrders": 523,
  "totalPlayAreaBookings": 89,
  "rating": 4.0,
  "location": "Good Earth City Centre, Sector 50, Gurgaum"
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid request data |
| 401 | Unauthorized - Missing or invalid token |
| 404 | Not Found - Resource not found |
| 500 | Server Error - Internal server error |

---

## Error Response Format

All errors follow this format:

```json
{
  "error": "Descriptive error message"
}
```

---

## Rate Limits

- No rate limiting implemented (add in production)
- Recommended: 100 requests per minute per IP

---

## Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+919876543210",
    "password": "secure123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "secure123"
  }'
```

### Get Menu
```bash
curl -X GET http://localhost:5000/api/menu
```

### Create Reservation
```bash
curl -X POST http://localhost:5000/api/reservations \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "phone": "+919876543210",
    "date": "2024-12-25T19:00:00Z",
    "time": "19:00",
    "guests": 4,
    "specialRequests": "Near window"
  }'
```

---

## Testing with Postman

1. Import these endpoints into Postman
2. Set up environment variables:
   - `base_url`: http://localhost:5000/api
   - `token`: Your JWT token from login response
3. Use `{{base_url}}` and `{{token}}` in your requests

---

**Last Updated:** December 2024
**API Version:** 1.0.0
