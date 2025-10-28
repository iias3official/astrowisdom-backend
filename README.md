# AstroWisdom Backend API

Backend server for AstroWisdom - Astrology Consultation Platform

## 🚀 Quick Start

### Prerequisites

- Node.js v14+
- MongoDB v4.4+
- Redis (optional, for caching)

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Edit .env with your configuration
nano .env

# Start development server
npm run dev
```

The server will start on `http://localhost:3000`

## 📁 Project Structure

```
astrowisdom-backend/
├── server.js                 # Express server entry point
├── docs/
│   └── api/                  # API contracts and schemas
│       ├── openapi.yaml      # OpenAPI specification
│       ├── schemas/          # JSON schemas for endpoints
│       └── README.md         # API documentation
├── src/
│   ├── routes/              # API routes
│   ├── controllers/         # Route controllers
│   ├── models/              # Mongoose models
│   ├── middleware/          # Custom middleware
│   ├── services/            # Business logic
│   ├── utils/               # Helper functions
│   └── config/              # Configuration files
├── tests/                   # Test files
├── .env.example            # Environment variables template
└── package.json
```

## 🔧 Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with hot reload
- `npm test` - Run tests

## 🌐 API Endpoints

### Health & Status

- `GET /healthz` - Health check endpoint
- `GET /version` - API version information
- `GET /api` - API endpoints overview

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/verify-otp` - Verify OTP
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - User logout

### Users

- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/horoscope` - Get user horoscope
- `GET /api/users/consultations` - Get consultation history

### Astrologers

- `GET /api/astrologers` - List astrologers (with filters)
- `GET /api/astrologers/:id` - Get astrologer details
- `GET /api/astrologers/:id/reviews` - Get astrologer reviews
- `POST /api/astrologers/:id/reviews` - Add review
- `POST /api/astrologers/:id/favorite` - Toggle favorite

### Chat

- `POST /api/chat/conversations` - Create conversation
- `GET /api/chat/conversations` - List user conversations
- `GET /api/chat/conversations/:id/messages` - Get messages
- `POST /api/chat/conversations/:id/messages` - Send message

### Calls

- `POST /api/calls/initiate` - Initiate call
- `GET /api/calls/:id/token` - Get Agora token
- `POST /api/calls/:id/end` - End call
- `GET /api/calls/history` - Get call history

### Wallet

- `GET /api/wallet/balance` - Get wallet balance
- `POST /api/wallet/recharge` - Recharge wallet
- `GET /api/wallet/transactions` - Get transaction history

### Payments

- `POST /api/payments/create` - Create payment order
- `POST /api/payments/verify` - Verify payment
- `POST /api/payments/refund` - Refund payment

### Horoscope

- `GET /api/horoscope/daily/:sign` - Daily horoscope
- `GET /api/horoscope/weekly/:sign` - Weekly horoscope
- `GET /api/horoscope/monthly/:sign` - Monthly horoscope

### Reports

- `POST /api/reports/generate` - Generate astrology report
- `GET /api/reports/:id` - Get report details
- `GET /api/reports` - List user reports
- `GET /api/reports/:id/download` - Download report PDF

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication.

Include the token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## 📝 Environment Variables

See `.env.example` for all required environment variables.

Key variables:
- `PORT` - Server port (default: 3000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT signing secret
- `FIREBASE_PROJECT_ID` - Firebase project ID
- `RZP_KEY_ID` - Razorpay key ID
- `AGORA_APP_ID` - Agora app ID

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage
```

## 📚 API Documentation

Full API documentation is available at:
- OpenAPI/Swagger: `/docs/api/openapi.yaml`
- Postman Collection: `/docs/api/postman_collection.json`

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Write/update tests
4. Submit a pull request

## 📄 License

ISC
