# FoodWorld API Documentation

## Base URL

```
http://localhost:8080/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

---

## 🔐 Authentication Endpoints

### 1. Register User

**POST** `/api/auth/register`

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "1234567890"
}
```

**Response:**

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzUxMiJ9...",
    "type": "Bearer",
    "userId": 1,
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "USER"
  }
}
```

### 2. Login

**POST** `/api/auth/login`

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:** Same as register response

### 3. Get Current User

**GET** `/api/auth/me` (Protected)

**Response:**

```json
{
  "success": true,
  "message": "Success",
  "data": {
    "id": 1,
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "phoneNumber": "1234567890",
    "roles": ["USER"],
    "createdAt": "2024-01-01T10:00:00"
  }
}
```

---

## 🍽 Restaurant Endpoints

### 1. Get All Restaurants

**GET** `/api/restaurants` (Public)

**Response:**

```json
{
  "success": true,
  "message": "Success",
  "data": [
    {
      "id": 1,
      "name": "Pizza Palace",
      "description": "Best pizza in town",
      "address": "123 Main St",
      "phoneNumber": "1234567890",
      "logoUrl": "https://example.com/logo.png",
      "createdAt": "2024-01-01T10:00:00",
      "menuItems": [...]
    }
  ]
}
```

### 2. Get Restaurant by ID

**GET** `/api/restaurants/{id}` (Public)

### 3. Create Restaurant

**POST** `/api/restaurants` (Public - but should be Admin only in production)

**Request Body:**

```json
{
  "name": "Pizza Palace",
  "description": "Best pizza in town",
  "address": "123 Main St",
  "phoneNumber": "1234567890",
  "logoUrl": "https://example.com/logo.png"
}
```

### 4. Update Restaurant

**PUT** `/api/restaurants/{id}` (Public - but should be Admin only in production)

### 5. Delete Restaurant

**DELETE** `/api/restaurants/{id}` (Public - but should be Admin only in production)

---

## 🍕 Menu Item Endpoints

### 1. Get Menu Items by Restaurant

**GET** `/api/restaurants/{restaurantId}/menu-items` (Public)

**Response:**

```json
{
  "success": true,
  "message": "Success",
  "data": [
    {
      "id": 1,
      "name": "Margherita Pizza",
      "description": "Classic pizza with tomato and mozzarella",
      "price": 12.99,
      "imageUrl": "https://example.com/pizza.jpg",
      "stock": 50,
      "available": true,
      "restaurantId": 1,
      "createdAt": "2024-01-01T10:00:00"
    }
  ]
}
```

### 2. Get Menu Item by ID

**GET** `/api/menu-items/{id}` (Public)

### 3. Add Menu Item (Admin)

**POST** `/api/restaurants/{restaurantId}/menu-items` (Public - but should be Admin only)

**Request Body:**

```json
{
  "name": "Margherita Pizza",
  "description": "Classic pizza with tomato and mozzarella",
  "price": 12.99,
  "imageUrl": "https://example.com/pizza.jpg",
  "stock": 50,
  "available": true
}
```

### 4. Update Menu Item (Admin)

**PUT** `/api/restaurants/{restaurantId}/menu-items/{menuItemId}` (Public - but should be Admin only)

### 5. Delete Menu Item (Admin)

**DELETE** `/api/restaurants/{restaurantId}/menu-items/{menuItemId}` (Public - but should be Admin only)

---

## 🛒 Cart Endpoints (Protected - User only)

### 1. Get Cart

**GET** `/api/cart`

**Response:**

```json
{
  "success": true,
  "message": "Success",
  "data": {
    "id": 1,
    "userId": 1,
    "cartItems": [
      {
        "id": 1,
        "menuItem": {
          "id": 1,
          "name": "Margherita Pizza",
          "price": 12.99,
          ...
        },
        "quantity": 2,
        "subtotal": 25.98
      }
    ],
    "total": 25.98
  }
}
```

### 2. Add Item to Cart

**POST** `/api/cart/items`

**Request Body:**

```json
{
  "menuItemId": 1,
  "quantity": 2
}
```

### 3. Update Cart Item Quantity

**PUT** `/api/cart/items/{cartItemId}?quantity=3`

### 4. Remove Item from Cart

**DELETE** `/api/cart/items/{cartItemId}`

### 5. Clear Cart

**DELETE** `/api/cart`

---

## 💳 Order Endpoints (Protected - User only)

### 1. Place Order

**POST** `/api/orders`

**Request Body:**

```json
{
  "deliveryAddress": "123 Main St, City, State 12345",
  "notes": "Please ring the doorbell"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Order placed successfully",
  "data": {
    "id": 1,
    "userId": 1,
    "status": "PLACED",
    "total": 25.98,
    "deliveryAddress": "123 Main St, City, State 12345",
    "notes": "Please ring the doorbell",
    "createdAt": "2024-01-01T10:00:00",
    "updatedAt": "2024-01-01T10:00:00",
    "orderItems": [
      {
        "id": 1,
        "menuItem": {...},
        "quantity": 2,
        "price": 12.99,
        "subtotal": 25.98
      }
    ]
  }
}
```

### 2. Get User Orders

**GET** `/api/orders`

### 3. Get Order by ID

**GET** `/api/orders/{id}`

### 4. Update Order Status (Admin)

**PUT** `/api/orders/{id}/status?status=PREPARING`

**Status values:** `PLACED`, `PREPARING`, `DELIVERED`

### 5. Get All Orders (Admin)

**GET** `/api/orders/admin/all`

### 6. Get Orders by Status (Admin)

**GET** `/api/orders/admin/status?status=PLACED`

---

## ⭐ Review Endpoints

### 1. Create Review (Protected)

**POST** `/api/reviews`

**Request Body:**

```json
{
  "restaurantId": 1,
  "menuItemId": 1, // Optional - can review restaurant or specific menu item
  "rating": 5,
  "comment": "Excellent food and service!"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Review created successfully",
  "data": {
    "id": 1,
    "userId": 1,
    "userName": "John Doe",
    "restaurantId": 1,
    "restaurantName": "Pizza Palace",
    "menuItemId": 1,
    "menuItemName": "Margherita Pizza",
    "rating": 5,
    "comment": "Excellent food and service!",
    "createdAt": "2024-01-01T10:00:00"
  }
}
```

### 2. Update Review (Protected)

**PUT** `/api/reviews/{id}`

### 3. Delete Review (Protected)

**DELETE** `/api/reviews/{id}`

### 4. Get Reviews by Restaurant

**GET** `/api/reviews/restaurant/{restaurantId}` (Public)

### 5. Get Reviews by Menu Item

**GET** `/api/reviews/menu-item/{menuItemId}` (Public)

### 6. Get User Reviews

**GET** `/api/reviews/my-reviews` (Protected)

### 7. Get Review by ID

**GET** `/api/reviews/{id}` (Public)

---

## 🔧 Admin Endpoints

All admin endpoints are prefixed with `/api/admin` and require ADMIN role:

### Restaurant Management

- **POST** `/api/admin/restaurants` - Create restaurant
- **PUT** `/api/admin/restaurants/{id}` - Update restaurant
- **DELETE** `/api/admin/restaurants/{id}` - Delete restaurant

### Menu Item Management

- **POST** `/api/admin/restaurants/{restaurantId}/menu-items` - Add menu item
- **PUT** `/api/admin/restaurants/{restaurantId}/menu-items/{menuItemId}` - Update menu item
- **DELETE** `/api/admin/restaurants/{restaurantId}/menu-items/{menuItemId}` - Delete menu item

---

## 📝 Error Responses

All errors follow this format:

```json
{
  "success": false,
  "message": "Error message here",
  "data": null
}
```

**Common HTTP Status Codes:**

- `200` - Success
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

---

## 🔑 Role-Based Access

- **USER**: Can register, login, manage cart, place orders, create reviews
- **ADMIN**: All USER permissions + manage restaurants, menu items, update order status

---

## 📌 Important Notes

1. **JWT Token**: Token expires after 24 hours (86400000 ms)
2. **Cart**: Automatically created when user registers
3. **Order Status Flow**: `PLACED` → `PREPARING` → `DELIVERED`
4. **Stock Management**: Stock is automatically updated when order is placed
5. **Reviews**: Users can review restaurants or specific menu items
6. **CORS**: Configured for `http://localhost:3000` and `http://localhost:5173`

---

## 🚀 Getting Started

1. **Start the application**: The server runs on port 8080
2. **Database**: Make sure MySQL is running and database `foodworld` exists
3. **Default Roles**: USER and ADMIN roles are automatically created on startup
4. **First Admin**: Register a user, then manually update the role in database to ADMIN

---

## 📞 Example React Integration

```javascript
// Register
const register = async (userData) => {
  const response = await fetch("http://localhost:8080/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  const data = await response.json();
  localStorage.setItem("token", data.data.token);
};

// Authenticated Request
const getCart = async () => {
  const token = localStorage.getItem("token");
  const response = await fetch("http://localhost:8080/api/cart", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return await response.json();
};
```
