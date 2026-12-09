<div align="center">

# 🛍️ Genways — Full-Stack E-Commerce Platform

[![React](https://img.shields.io/badge/React-19.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-LTS-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-5.x-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Cloudinary](https://img.shields.io/badge/Cloudinary-Media_CDN-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white)](https://cloudinary.com/)
[![Razorpay](https://img.shields.io/badge/Razorpay-Payments-0C2451?style=for-the-badge&logo=razorpay&logoColor=white)](https://razorpay.com/)
[![JWT](https://img.shields.io/badge/JWT-Authentication-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)

<p align="center">
  <b>A full-stack MERN e-commerce web application featuring a customer-facing storefront, a dedicated admin management dashboard, and a RESTful backend API with Google OAuth, Cloudinary multi-image hosting, and Razorpay online payment integration.</b>
</p>

[Key Features](#-key-features) • [Tech Stack](#-tech-stack) • [Database Design](#-database-schema-design) • [API Reference](#-api-endpoints) • [Project Structure](#-project-structure) • [Getting Started](#-getting-started) • [Engineering Decisions](#-key-engineering-decisions)

</div>

---

## 📌 Executive Summary

**Genways** is an end-to-end full-stack e-commerce platform built to deliver a complete online shopping and store-management experience. It separates the **Customer Storefront** (`frontend`), **Admin Dashboard** (`admin`), and **REST API** (`backend`) into modular applications backed by MongoDB Atlas, Cloudinary CDN, and Razorpay.

Customers can register or sign in with Google OAuth, browse and filter apparel across categories and sub-categories, manage persistent shopping carts by product size and quantity, and complete purchases via Cash on Delivery or Razorpay. Administrators have a dedicated portal to upload multi-image products, manage inventory, and track or update customer order statuses.

---

## 🌟 Key Features

### 1. 🛒 Customer Storefront (`frontend`)
- **Authentication & Google OAuth**: Email/password registration and login alongside one-click Google OAuth (`@react-oauth/google` & Firebase), backed by JWT stored in HTTP-only cookies.
- **Product Discovery & Filtering**: Browse products by category (`Men`, `Women`, `Kids`), sub-category (`TopWear`, `BottomWear`, `WinterWear`), and bestseller status, with dedicated product detail views.
- **Persistent Shopping Cart**: Add items with size selection, update quantities, and sync cart state directly with MongoDB (`cartData`).
- **Checkout & Online Payments**: Place orders with Cash on Delivery (COD) or online payment via **Razorpay** order creation and signature verification.
- **Order Tracking**: View personal order history and live fulfillment status.

### 2. 🛠️ Admin Dashboard (`admin`)
- **Protected Admin Portal**: Dedicated admin login and session verification (`adminAuth` middleware).
- **Multi-Image Product Creation**: Upload up to 4 product images (`image1`–`image4`) with name, description, price, category, sub-category, sizes (`S`, `M`, `L`, `XL`, `XXL`), and bestseller toggle.
- **Inventory Management**: View all listed products and remove items from the catalog.
- **Order Management**: Inspect customer orders and update order delivery statuses.

### 3. 🔐 Backend Security & Media Pipeline (`backend`)
- **HTTP-Only Cookie Auth**: Signed JWT tokens delivered via HTTP-only cookies with `bcryptjs` password hashing.
- **Automated Cloud Media Pipeline**: Multipart file uploads handled by Multer with unique filenames, streamed to Cloudinary CDN, and cleaned up from local temp storage (`fs.unlinkSync` in `try/finally`).
- **CORS & Input Validation**: Configured credentialed CORS for storefront and admin origins alongside `validator` and Mongoose schema validation.

---

## 🛠 Tech Stack

| Domain | Technology | Purpose |
|---|---|---|
| **Storefront & Admin UI** | **React 19** | Component-based user interfaces |
| **Build Tool** | **Vite 6** | Fast HMR and optimized production bundling |
| **Styling** | **Tailwind CSS v4** | Responsive, utility-first UI styling |
| **Routing** | **React Router DOM v7** | Client-side routing and protected views |
| **HTTP & Feedback** | **Axios & React Toastify** | Credentialed API requests and toast notifications |
| **OAuth (Storefront)** | **@react-oauth/google & Firebase** | Google Sign-In integration |
| **Backend Runtime** | **Node.js** | Server-side JavaScript runtime |
| **Backend Framework** | **Express 5** | RESTful routing, middleware, and controllers |
| **Database & ODM** | **MongoDB Atlas & Mongoose 8** | NoSQL document storage and schema modeling |
| **Media Storage** | **Multer & Cloudinary** | Multipart upload handling and CDN image delivery |
| **Payments** | **Razorpay** | Online payment order creation and verification |
| **Security** | **JWT & bcryptjs** | HTTP-only cookie sessions and password hashing |

---

## 🗄 Database Schema Design

| Model | Key Fields | Purpose |
|---|---|---|
| **User** | `name`, `email`, `password`, `cartData` | Stores customer credentials and persistent size-mapped cart state |
| **Product** | `name`, `description`, `price`, `category`, `subCategory`, `sizes`, `bestseller`, `image1`–`image4`, `date` | Stores catalog items with 4 Cloudinary image URLs and available sizes |
| **Order** | `userId`, `items`, `amount`, `address`, `status`, `paymentMethod`, `payment`, `date` | Tracks customer orders, shipping details, payment status, and fulfillment state |

---

## 🔌 API Endpoints

### 🔐 Authentication (`/api/auth`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/registration` | Public | Register a new customer account and issue JWT cookie |
| `POST` | `/api/auth/login` | Public | Authenticate customer credentials and issue JWT cookie |
| `GET` | `/api/auth/logout` | Public | Clear authentication cookie |
| `POST` | `/api/auth/googlelogin` | Public | Authenticate or register via Google OAuth |
| `POST` | `/api/auth/adminlogin` | Public | Authenticate admin credentials and issue JWT cookie |

### 👤 Users (`/api/user`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/user/getcurrentuser` | Protected | Fetch authenticated customer profile |
| `GET` | `/api/user/getadmin` | Admin | Verify and fetch authenticated admin session |

### 📦 Products (`/api/product`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/product/addproduct` | Public | Upload 4 product images (Multer + Cloudinary) and create product |
| `GET` | `/api/product/list` | Public | Fetch all products in catalog |
| `POST` | `/api/product/remove/:id` | Admin | Remove a product by ID |

### 🛒 Cart (`/api/cart`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/cart/get` | Protected | Fetch authenticated user's cart data |
| `POST` | `/api/cart/add` | Protected | Add product and size to cart |
| `POST` | `/api/cart/update` | Protected | Update item quantity in cart |

### 🧾 Orders (`/api/order`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/order/placeorder` | Protected | Place a Cash on Delivery order |
| `POST` | `/api/order/razorpay` | Protected | Create a Razorpay payment order |
| `POST` | `/api/order/verifyrazorpay` | Protected | Verify Razorpay payment signature |
| `POST` | `/api/order/userorder` | Protected | Fetch orders for the logged-in user |
| `POST` | `/api/order/list` | Admin | Fetch all customer orders |
| `POST` | `/api/order/status` | Admin | Update order fulfillment status |

---

## 📂 Project Structure

```text
genways/
├── backend/
│   ├── config/          # Database (db.js), Cloudinary, and token helpers
│   ├── controller/      # Auth, user, product, cart, and order controllers
│   ├── middleware/      # isAuth, adminAuth, and Multer upload middleware
│   ├── model/           # Mongoose schemas (User, Product, Order)
│   ├── routes/          # Express route definitions
│   ├── index.js         # Express app bootstrap & CORS configuration
│   └── package.json
├── frontend/
│   ├── src/             # Customer storefront pages, components, and context
│   └── package.json
├── admin/
│   ├── src/             # Admin dashboard pages (Add, List, Orders, Login) and context
│   └── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB Atlas](https://www.mongodb.com/) URI or local MongoDB instance
- [Cloudinary](https://cloudinary.com/) account for product image hosting
- [Razorpay](https://razorpay.com/) account for online payments

---

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd genways
```

---

### 2. Backend Setup
1. Navigate to `backend/` and install dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Create `backend/.env`:
   ```env
   PORT=8000
   MONGODB_URL=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ADMIN_EMAIL=your_admin_email
   ADMIN_PASSWORD=your_admin_password
   CLOUDINARY_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_key_secret
   ```
3. Start the backend server:
   ```bash
   npm run dev
   ```
   *The server runs on `http://localhost:8000`.*

---

### 3. Frontend (Storefront) Setup
```bash
cd ../frontend
npm install
npm run dev
```

---

### 4. Admin Dashboard Setup
```bash
cd ../admin
npm install
npm run dev
```

---

## 💡 Key Engineering Decisions

1. **Decoupled Storefront & Admin Clients**:
   - Separating `frontend` and `admin` into independent Vite + React apps keeps customer bundles lean while giving administrators a dedicated workflow for inventory and order management.

2. **Ephemeral Disk Cleanup for Multi-Image Uploads**:
   - Multer stores incoming product images with unique timestamped filenames in `backend/public`, streams them to Cloudinary, and removes temporary files in a `try/finally` block so failed or concurrent uploads never leave orphaned files or collide on disk.

3. **Cookie-Based JWT & Role Separation**:
   - Authentication tokens are issued in HTTP-only cookies and validated separately via `isAuth` (customers) and `adminAuth` (administrators), protecting sensitive admin endpoints without exposing tokens to client-side scripts.

4. **Dual Payment Architecture (COD + Razorpay)**:
   - Supports both Cash on Delivery and Razorpay online checkout with server-side payment verification before persisting confirmed orders.

---

<div align="center">
  <b>Built with ❤️ for scalable, modern e-commerce experiences.</b>
</div>

