# E-commerce Backend

A simple MVC-style Node.js and Express backend for an e-commerce app. It stores data in JSON files under the `data/` directory, so it is easy to run locally without a database.

## Features

- User registration and login
- Product listing and product detail lookup
- Admin-only product create/update/delete routes
- Cart management for users
- Checkout flow that creates orders and reduces stock
- Health check endpoint

## Project Structure

- `app.js` - Express entry point
- `controllers/` - Request handlers
- `models/` - JSON file access logic
- `routes/` - API route definitions
- `middleware/` - Auth middleware
- `data/` - JSON storage for users, products, carts, and orders

## Requirements

- Node.js 18+
- npm

## Installation

```bash
npm install
```

## Run the server

```bash
npm start
```

The server will run on `http://localhost:3000` by default.

## Run the smoke test

```bash
npm test
```

The test script checks the main routes, user registration/login, admin product creation, cart updates, and checkout flow. It backs up and restores the JSON data files so your sample data is not permanently changed.

## Main API Endpoints

### Health

- `GET /`

### Users

- `POST /api/users/register`
- `POST /api/users/login`

### Products

- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products` (admin only, requires `x-user-id` header)
- `PUT /api/products/:id` (admin only, requires `x-user-id` header)
- `DELETE /api/products/:id` (admin only, requires `x-user-id` header)

### Cart

- `GET /api/cart/:user_id`
- `POST /api/cart/:user_id`
- `DELETE /api/cart/:user_id`

### Orders

- `GET /api/orders/:user_id`
- `POST /api/orders/:user_id`

## Notes

- The default admin user is:
  - username: `admin`
  - password: `admin123`
- The app uses a simple header-based authentication flow. For protected admin routes, send the user ID in the `x-user-id` header.
