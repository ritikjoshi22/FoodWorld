# FoodWorld - Restaurant Management System

A comprehensive Spring Boot backend application for a food delivery/restaurant management system with JWT authentication, role-based access control, and full CRUD operations.

## 🚀 Features

### 👤 User Module
- User registration and login
- JWT-based authentication
- Role-based access control (USER / ADMIN)

### 🍽 Restaurant Module (Admin)
- Add, update, and delete restaurants
- Upload restaurant logos/images
- Manage menu items
- Update stock and availability

### 🛒 Cart Module (User)
- Add food items to cart
- Increase/decrease quantity
- Remove items
- Automatic cart total calculation

### 💳 Order Module
- Place orders from cart
- Order status tracking: `PLACED` → `PREPARING` → `DELIVERED`
- View order history
- Admin can update order status

### ⭐ Review Module
- Users can rate restaurants
- Users can rate specific menu items
- View reviews for restaurants and menu items

## 📋 Prerequisites

- Java 25
- Maven 3.6+
- MySQL 8.0+
- Spring Boot 4.0.0

## 🛠️ Setup Instructions

### 1. Database Setup

Create a MySQL database:
```sql
CREATE DATABASE foodworld;
```

Update database credentials in `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/foodworld
spring.datasource.username=root
spring.datasource.password=your_password
```

### 2. Build and Run

```bash
# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

### 3. Default Roles

The application automatically creates `USER` and `ADMIN` roles on startup.

### 4. Create First Admin User

1. Register a user through the API
2. Manually update the user's role in the database:
```sql
-- Find the user ID
SELECT id, email FROM users;

-- Find the ADMIN role ID
SELECT id FROM roles WHERE name = 'ADMIN';

-- Add ADMIN role to user (replace user_id and role_id)
INSERT INTO user_roles (user_id, role_id) VALUES (1, 2);
```

## 📁 Project Structure

```
src/main/java/com/example/foodWorld/
├── config/
│   └── DataInitializer.java          # Initializes default roles
├── controller/
│   ├── AdminController.java          # Admin-only endpoints
│   ├── AuthController.java           # Authentication endpoints
│   ├── CartController.java           # Cart management
│   ├── MenuItemController.java       # Menu item endpoints
│   ├── OrderController.java          # Order management
│   ├── RestaurantController.java     # Restaurant endpoints
│   └── ReviewController.java         # Review endpoints
├── dto/
│   ├── CartItemRequest.java
│   ├── LoginRequest.java
│   ├── MenuItemRequest.java
│   ├── OrderRequest.java
│   ├── RegisterRequest.java
│   ├── RestaurantRequest.java
│   └── ReviewRequest.java
├── exception/
│   ├── BadRequestException.java
│   ├── GlobalExceptionHandler.java
│   ├── ResourceNotFoundException.java
│   └── UnauthorizedException.java
├── model/
│   ├── enums/
│   │   ├── OrderStatus.java
│   │   └── UserRole.java
│   ├── Cart.java
│   ├── CartItem.java
│   ├── MenuItem.java
│   ├── Order.java
│   ├── OrderItem.java
│   ├── Restaurant.java
│   ├── Review.java
│   ├── Role.java
│   └── User.java
├── repo/
│   ├── CartItemRepository.java
│   ├── CartRepository.java
│   ├── MenuItemRepository.java
│   ├── OrderItemRepository.java
│   ├── OrderRepository.java
│   ├── RestaurantRepository.java
│   ├── ReviewRepository.java
│   ├── RoleRepository.java
│   └── UserRepository.java
├── response/
│   ├── ApiResponse.java
│   ├── AuthResponse.java
│   ├── CartItemResponse.java
│   ├── CartResponse.java
│   ├── MenuItemResponse.java
│   ├── OrderItemResponse.java
│   ├── OrderResponse.java
│   ├── RestaurantResponse.java
│   ├── ReviewResponse.java
│   └── UserResponse.java
├── security/
│   ├── CustomUserDetailsService.java
│   ├── JwtAuthenticationFilter.java
│   ├── JwtTokenProvider.java
│   └── SecurityConfig.java
└── service/
    ├── CartService.java
    ├── CartServiceImpl.java
    ├── OrderService.java
    ├── OrderServiceImpl.java
    ├── RestaurantService.java
    ├── RestaurantServiceImpl.java
    ├── ReviewService.java
    ├── ReviewServiceImpl.java
    ├── UserService.java
    └── UserServiceImpl.java
```

## 🔗 API Endpoints

See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for complete API documentation.

### Quick Reference

**Authentication:**
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

**Restaurants:**
- `GET /api/restaurants` - Get all restaurants (Public)
- `GET /api/restaurants/{id}` - Get restaurant by ID (Public)
- `POST /api/restaurants` - Create restaurant
- `PUT /api/restaurants/{id}` - Update restaurant
- `DELETE /api/restaurants/{id}` - Delete restaurant

**Menu Items:**
- `GET /api/restaurants/{restaurantId}/menu-items` - Get menu items (Public)
- `GET /api/menu-items/{id}` - Get menu item by ID (Public)
- `POST /api/restaurants/{restaurantId}/menu-items` - Add menu item
- `PUT /api/restaurants/{restaurantId}/menu-items/{menuItemId}` - Update menu item
- `DELETE /api/restaurants/{restaurantId}/menu-items/{menuItemId}` - Delete menu item

**Cart (Protected - User only):**
- `GET /api/cart` - Get user's cart
- `POST /api/cart/items` - Add item to cart
- `PUT /api/cart/items/{cartItemId}?quantity=3` - Update quantity
- `DELETE /api/cart/items/{cartItemId}` - Remove item
- `DELETE /api/cart` - Clear cart

**Orders (Protected - User only):**
- `POST /api/orders` - Place order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/{id}` - Get order by ID
- `PUT /api/orders/{id}/status?status=PREPARING` - Update status (Admin)

**Reviews:**
- `POST /api/reviews` - Create review (Protected)
- `GET /api/reviews/restaurant/{restaurantId}` - Get restaurant reviews (Public)
- `GET /api/reviews/menu-item/{menuItemId}` - Get menu item reviews (Public)
- `GET /api/reviews/my-reviews` - Get user's reviews (Protected)
- `PUT /api/reviews/{id}` - Update review (Protected)
- `DELETE /api/reviews/{id}` - Delete review (Protected)

## 🔐 Security

- **JWT Authentication**: Tokens expire after 24 hours
- **Password Encryption**: BCrypt password hashing
- **Role-Based Access**: USER and ADMIN roles
- **CORS**: Configured for React frontend (localhost:3000, localhost:5173)

## 📊 Database Schema

### Relationships

- **User** ↔ **Cart**: One-to-One
- **Restaurant** ↔ **MenuItems**: One-to-Many
- **Order** ↔ **OrderItems**: One-to-Many
- **User** ↔ **Restaurant** (through Reviews): Many-to-Many

### Tables

- `users` - User accounts
- `roles` - User roles (USER, ADMIN)
- `user_roles` - User-Role mapping
- `restaurants` - Restaurant information
- `menu_items` - Menu items
- `carts` - User shopping carts
- `cart_items` - Cart items
- `orders` - Orders
- `order_items` - Order items
- `reviews` - Reviews

## 🧪 Testing with React Frontend

### Example API Calls

```javascript
// Register
const register = async (userData) => {
  const response = await fetch('http://localhost:8080/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData)
  });
  const data = await response.json();
  localStorage.setItem('token', data.data.token);
  return data;
};

// Authenticated Request
const getCart = async () => {
  const token = localStorage.getItem('token');
  const response = await fetch('http://localhost:8080/api/cart', {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  return await response.json();
};

// Place Order
const placeOrder = async (orderData) => {
  const token = localStorage.getItem('token');
  const response = await fetch('http://localhost:8080/api/orders', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(orderData)
  });
  return await response.json();
};
```

## 📝 Notes

1. **Cart Creation**: Automatically created when user registers
2. **Stock Management**: Stock is automatically updated when order is placed
3. **Order Status**: Can only move forward: `PLACED` → `PREPARING` → `DELIVERED`
4. **Reviews**: Users can review restaurants or specific menu items
5. **Image Uploads**: Currently accepts URLs. For file uploads, implement a file storage service.

## 🐛 Troubleshooting

### Database Connection Issues
- Verify MySQL is running
- Check database credentials in `application.properties`
- Ensure database `foodworld` exists

### JWT Token Issues
- Check token expiration (24 hours default)
- Verify token is sent in `Authorization: Bearer <token>` header
- Ensure token is not expired

### Role Access Issues
- Verify user has correct role in `user_roles` table
- Check role name matches exactly: `USER` or `ADMIN`

## 📄 License

This project is for educational purposes.

## 👨‍💻 Development

Built with:
- Spring Boot 4.0.0
- Spring Security
- Spring Data JPA
- MySQL
- JWT (jjwt 0.11.5)
- Lombok
- Maven

---

For detailed API documentation, see [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

