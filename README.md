# FreshCart 🍃 - Modern Premium Grocery E-Commerce Application

Welcome to **FreshCart**, a fully production-ready, beautiful, and modern Grocery E-Commerce shopping platform built from the ground up to operate out-of-the-box with **zero-setup relational JSON database logic**. 

Users can browse organic products, filter by categories, perform fast keyword searches, manage shopping carts in real time with dynamic quantity and stock limits, apply promo codes, place orders, and review past order receipts.

---

## 🏗️ Project Architecture & Directory Structure

FreshCart is organized into two primary modular components:
1. **`/backend`**: A Node.js + Express REST API server simulating a relational SQL schema using atomic-writing, transaction-safe JSON storage.
2. **`/frontend`**: A fast Vite + React SPA styled in bespoke, premium **Vanilla CSS** following state-of-the-art modern visual designs (organic palette, glassmorphism, responsive grids, micro-interactions).

```
Website/
├── backend/
│   ├── data/                 # Relational JSON Tables (seeded)
│   │   ├── categories.json
│   │   ├── products.json
│   │   ├── users.json
│   │   ├── carts.json
│   │   ├── cartItems.json
│   │   ├── orders.json
│   │   └── orderItems.json
│   ├── src/
│   │   ├── database/
│   │   │   └── db.js         # Transaction-safe Atomic DB Writer
│   │   ├── controllers/      # Business & stock transaction controllers
│   │   │   ├── productController.js
│   │   │   ├── cartController.js
│   │   │   └── orderController.js
│   │   ├── routes/           # REST API Route Declarations
│   │   │   ├── productRoutes.js
│   │   │   ├── cartRoutes.js
│   │   │   └── orderRoutes.js
│   │   ├── app.js            # Express config & middleware CORS hooks
│   │   └── server.js         # Server runner port 5000
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/       # Elegant glassmorphic drawers & cards
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── CartDrawer.jsx
│   │   │   ├── SkeletonLoader.jsx
│   │   │   └── Toast.jsx
│   │   ├── pages/            # Shopping interfaces
│   │   │   ├── Home.jsx
│   │   │   ├── ProductListing.jsx
│   │   │   ├── ProductDetails.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   └── OrderSuccess.jsx
│   │   ├── context/          # State managers
│   │   │   ├── CartContext.jsx
│   │   │   └── UserContext.jsx
│   │   ├── services/
│   │   │   └── api.js         # HTTP API Client
│   │   ├── App.jsx           # Dynamic SPA Router & Layout Wrapper
│   │   ├── index.css         # Typography & HSL Design Tokens
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## ⚡ Quick Start: Localhost Setup & Running Instructions

Ensure you have **Node.js (v16 or higher)** installed on your machine.

### Step 1: Run the Backend Server
1. Open a new terminal / command prompt.
2. Navigate to the backend directory:
   ```bash
   cd backend
   ```
3. Run the backend development server:
   ```bash
   npm start
   ```
   *The backend will boot up on **`http://localhost:5000`**.*

### Step 2: Run the Frontend Server
1. Open a second terminal / command prompt.
2. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
3. Run the React + Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend will boot up on **`http://localhost:5173`** (or next available local port).*
4. Open your browser and navigate to `http://localhost:5173` to experience the shop!

---

## 📡 REST API Documentation Reference

All API endpoints are prefixed with `/api` and expect JSON payload bodies:

| Method | Endpoint | Description | Query / Request JSON Format |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/products` | Get products (filtered/searched) | `?search=apple&category=1` (Optional) |
| **GET** | `/api/products/:id` | Get details for single product | None |
| **GET** | `/api/products/categories` | Get catalog categories list | None |
| **GET** | `/api/cart` | Get current active cart details | None |
| **POST** | `/api/cart` | Add a product item to cart | `{"productId": 1, "quantity": 2}` |
| **PUT** | `/api/cart/:productId` | Update item quantity in cart | `{"quantity": 5}` (set 0 to remove) |
| **DELETE** | `/api/cart/:productId` | Delete item from cart | None |
| **POST** | `/api/checkout` | Process checkout and place order | `{"shippingDetails": {"name", "email", "address", "phone"}, "paymentMethod": "Credit Card"}` |
| **GET** | `/api/orders` | Get past order list history | None |
| **GET** | `/api/orders/:id` | Get single past order details invoice | None |

---

## 🎁 Integrated Delight & Custom Features

- **Relational JSON Storage (`db.js`)**: Resolves binary dependency compilation problems on Windows by writing atomically (via temp-file swapping) to standard JSON files while maintaining a pure foreign-key relational link schema between `Carts`, `CartItems`, `Orders`, and `OrderItems`!
- **Stock Management Transactions**: Checkout automatically validates stock, decrements quantities inside `products.json` on successful payment, and returns appropriate 400 error codes if items sell out mid-session.
- **Micro-Animations & Smooth transitions**: Features floating header cards, spring-loaded navbar cart bump indicators when adding items, skeleton load screens, and drawer sliding panels.
- **Promo Codes Validation**: Enter **`FRESH10`** in the Cart page to apply an instant 10% discount, or **`ORGANIC20`** to apply a 20% discount on all subtotal sums!
- **Mock Account Orchestrator**: The system auto-provisions a default profile ("John Doe") on startup to let users shop, modify addresses, and checkout without login barriers.
