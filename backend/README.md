# ZenvyMart Backend

Production-style REST API foundation for ZenvyMart.

## Stack

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- JWT
- bcrypt
- CORS
- HTTP-only authentication cookie

## Setup

1. Copy `.env.example` to `.env`.
2. Put your MongoDB Atlas connection string in `MONGODB_URI`.
3. Change `JWT_SECRET`.
4. Install packages:

```bash
npm install
```

5. Start development server:

```bash
npm run dev
```

6. Health check:

`http://localhost:5000/api/health`

## Seed demo data

```bash
npm run seed
```

Demo admin:
- email: `admin@zenvymart.com`
- password: `Admin@12345`

Demo customer:
- email: `customer@zenvymart.com`
- password: `Customer@12345`

Change these credentials before production.

## Main API groups

- `/api/auth`
- `/api/products`
- `/api/categories`
- `/api/cart`
- `/api/wishlist`
- `/api/reviews`
- `/api/orders`
- `/api/admin`
