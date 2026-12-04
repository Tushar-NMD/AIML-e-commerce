# E-commerce Backend API

Complete REST API for the MERN Stack E-commerce application.

## 🚀 Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Razorpay** - Payment gateway
- **Cloudinary** - Image storage
- **Nodemailer** - Email service

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## 🛠️ Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your configuration:
   - MongoDB URI
   - JWT Secret
   - Cloudinary credentials (optional)
   - Email credentials (optional)
   - Razorpay keys (optional)

3. **Start MongoDB:**
   ```bash
   # If using local MongoDB
   mongod
   ```

4. **Run the server:**
   ```bash
   # Development mode with nodemon
   npm run dev
   
   # Production mode
   npm start
   ```

The API will be running on `http://localhost:5000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `PUT /api/auth/password` - Update password (Protected)
- `POST /api/auth/logout` - Logout user (Protected)

### Users
- `GET /api/users/profile` - Get user profile (Protected)
- `PUT /api/users/profile` - Update profile (Protected)
- `GET /api/users/addresses` - Get user addresses (Protected)
- `GET /api/users` - Get all users (Admin)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get single category
- `POST /api/categories` - Create category (Admin)

### Cart
- `GET /api/cart` - Get user cart (Protected)
- `POST /api/cart` - Add to cart (Protected)
- `DELETE /api/cart/:itemId` - Remove from cart (Protected)

### Orders
- `POST /api/orders` - Create order (Protected)
- `GET /api/orders/my-orders` - Get user orders (Protected)
- `GET /api/orders/:id` - Get order by ID (Protected)
- `GET /api/orders` - Get all orders (Admin)

### Reviews
- `GET /api/reviews/:productId` - Get product reviews
- `POST /api/reviews` - Create review (Protected)

### Payments
- `POST /api/payments/create-order` - Create Razorpay order (Protected)
- `POST /api/payments/verify` - Verify payment (Protected)

### Health Check
- `GET /api/health` - Check server status
- `GET /` - API info

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication.

### Register/Login Response
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "jwt_token_here"
  }
}
```

### Using Protected Routes
Include the JWT token in the Authorization header:
```
Authorization: Bearer your_jwt_token
```

## 🗂️ Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   └── auth.controller.js   # Authentication logic
│   ├── middleware/
│   │   ├── auth.middleware.js   # JWT authentication
│   │   └── errorHandler.js      # Error handling
│   ├── models/
│   │   ├── User.model.js        # User schema
│   │   ├── Product.model.js     # Product schema
│   │   ├── Category.model.js    # Category schema
│   │   └── Order.model.js       # Order schema
│   ├── routes/
│   │   ├── auth.routes.js       # Auth routes
│   │   ├── user.routes.js       # User routes
│   │   ├── product.routes.js    # Product routes
│   │   ├── category.routes.js   # Category routes
│   │   ├── cart.routes.js       # Cart routes
│   │   ├── order.routes.js      # Order routes
│   │   ├── review.routes.js     # Review routes
│   │   └── payment.routes.js    # Payment routes
│   ├── utils/
│   │   └── generateToken.js     # JWT token generator
│   └── server.js                # Entry point
├── .env                          # Environment variables
├── .env.example                  # Environment template
├── .gitignore
├── package.json
└── README.md
```

## 🔒 Security Features

- **Helmet** - Security headers
- **CORS** - Cross-Origin Resource Sharing
- **Rate Limiting** - Prevent abuse
- **MongoDB Sanitization** - Prevent NoSQL injection
- **JWT Authentication** - Secure token-based auth
- **Password Hashing** - bcrypt encryption

## 🧪 Testing the API

### Using cURL
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Using Postman/Thunder Client
1. Import the API endpoints
2. Set environment variable for `token`
3. Test protected routes with token

## 📝 Development Notes

### Current Status
- ✅ Server setup complete
- ✅ MongoDB connection configured
- ✅ Authentication system implemented
- ✅ User model with addresses
- ✅ Product, Category, Order models
- ✅ JWT middleware
- ✅ Error handling
- ✅ Security middleware
- ✅ Route structure
- 🔜 Complete controller implementations
- 🔜 Payment integration
- 🔜 Email service
- 🔜 Image upload

### Next Steps
1. Install dependencies: `npm install`
2. Start MongoDB
3. Run server: `npm run dev`
4. Test authentication endpoints
5. Implement remaining controllers
6. Add payment integration
7. Add email service
8. Add image upload

## 🚀 Deployment

### Environment Variables for Production
- Set `NODE_ENV=production`
- Use secure `JWT_SECRET`
- Use MongoDB Atlas URI
- Configure Cloudinary
- Configure email service
- Configure Razorpay

### Deployment Platforms
- Heroku
- Railway
- Render
- AWS EC2
- DigitalOcean

## 📄 License

ISC

## 👥 Author

E-commerce MERN Stack Project
