# Practical 8 - Authentication & Testing

A Node.js REST API with JWT Authentication, Payment Mockup, and Image Upload.

## Features
- JWT Authentication (Register, Login, Protected Routes)
- Password hashing with bcryptjs
- Payment Mockup API (success/failure simulation)
- Product Image Upload with Multer + Cloudinary
- Input validation with express-validator
- Deployed on Render

## Tech Stack
- Node.js + Express
- MongoDB + Mongoose
- JWT + bcryptjs
- Multer + Cloudinary
- express-validator

## Setup

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/practical8
cd practical8
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create `.env` file
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### 4. Run the server
```bash
npm run dev
```

## API Endpoints

### Auth
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/register | Register user | No |
| POST | /api/auth/login | Login user | No |
| GET | /api/auth/profile | Get profile | Yes |

### Payment
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/payment/pay | Process payment | Yes |
| GET | /api/payment/status/:id | Check status | Yes |

### Upload
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/upload/image | Upload product image | Yes |

## Sample Requests

### Register
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Payment
```json
POST /api/payment/pay
Headers: Authorization: Bearer <token>
{
  "amount": 500,
  "cardNumber": "1234567890123456",
  "cardHolder": "John Doe"
}
```

### Upload Image
```
POST /api/upload/image
Headers: Authorization: Bearer <token>
Body: form-data → key: image, value: [select file]
```

## Deployment
Deployed on **Render**: [Your live URL here]
