<div align="center">

# 🛒 SHOP.CO
## Full-Stack MERN E-Commerce Platform | Production-Ready & Interview-Ready

[![Live Demo](https://img.shields.io/badge/Live-Demo-success?style=for-the-badge&logo=vercel&logoColor=white)](https://shopco.sbs)
[![Frontend](https://img.shields.io/badge/Frontend-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://shopco.sbs)
[![Backend](https://img.shields.io/badge/Backend-Render-46E3B7?style=for-the-badge&logo=render&logoColor=white)](https://sss-project-jc2m.onrender.com)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

**A production-grade, authentic, and interview-ready e-commerce web application** inspired by Flipkart and Amazon, built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js).

✨ **Features:** Google OAuth2 | Gmail OTP Verification | Razorpay Payments | Wishlist | Reviews | Admin Dashboard | Dark Glassmorphism UI

---

### 🚀 Quick Links

| Section | Link |
|---------|------|
| 🌐 **Live Website** | [shopco.sbs](https://shopco.sbs) |
| 🎨 **Frontend (Vercel)** | [ssproduct.vercel.app](https://ssproduct.vercel.app) |
| 🔧 **Backend API (Render)** | [sss-project-jc2m.onrender.com](https://sss-project-jc2m.onrender.com) |
| 📱 **Developer Portfolio** | [Siddhartha Gupta](https://Siddharthagupta.vercel.app) |
| 💼 **LinkedIn** | [Siddhartha Gupta](https://www.linkedin.com/in/Siddharthagupta3) |
| 🐙 **GitHub** | [@Siddharthagupta3](https://github.com/Siddharthagupta3) |

---

### 📋 Table of Contents

- [Project Overview](#-project-overview)
- [🎯 Key Features](#-key-features)
- [🛠 Tech Stack](#-tech-stack)
- [📁 Project Architecture](#-project-architecture)
- [🔐 Security Features](#-security-features)
- [📱 UI/UX Highlights](#-uiux-highlights)
- [🚀 Deployment](#-deployment)
- [💡 What Recruiters Look For](#-what-recruiters-look-for)
- [🎓 Interview Preparation](#-interview-preparation)
- [🛠 Local Setup](#-local-setup)
- [📸 Screenshots](#-screenshots)
- [🔮 Future Scope](#-future-scope)
- [📝 License](#-license)

---

</div>

## 🌟 Project Overview

**SHOP.CO** is a full-stack e-commerce platform designed to demonstrate end-to-end full-stack development skills. It handles real-world scenarios like authentication, payments, order management, and admin operations with a modern, responsive UI.

### 🎯 Business Value
- **Complete User Journey:** From product discovery → cart → checkout → payment → order tracking
- **Seller/Admin Features:** Product management, order fulfillment, revenue analytics
- **Payment Integration:** Razorpay integration with server-side signature verification
- **Authentication:** Google OAuth2 + Gmail OTP for secure user verification

### 📊 Project Metrics
- **Frontend:** React 19 + Vite + Tailwind CSS v4
- **Backend:** Node.js + Express.js + MongoDB Atlas
- **Authentication:** JWT + Google OAuth2 + OTP Verification
- **Payment:** Razorpay (Test/Live mode)
- **Deployment:** Vercel (Frontend) + Render (Backend) + MongoDB Atlas (Database)

---

## 🎯 Key Features

### 🔐 Authentication & Authorization
- ✅ **Google OAuth2 Sign-In** - One-click authentication with Google Identity Services
- ✅ **Gmail OTP Verification** - 6-digit OTP via Nodemailer for email verification
- ✅ **JWT Token Management** - Secure token-based authentication with localStorage/sessionStorage fallback
- ✅ **Role-Based Access Control** - User, Seller, and Admin roles with protected routes
- ✅ **Password Reset** - Forgot password with OTP-based reset flow

### 🛍️ E-Commerce Features
- ✅ **Product Catalog** - Browse products with filters, search, and categories
- ✅ **Shopping Cart** - Add/remove items, quantity management, real-time updates
- ✅ **Wishlist** - Save products for later with heart toggle animation
- ✅ **Product Reviews** - Star ratings, verified buyer badges, review submission
- ✅ **PIN Code Delivery** - Indian PIN code-based delivery estimation
- ✅ **Order Tracking** - Visual timeline: Confirmed → Packed → Shipped → Delivered

### 💳 Payment Integration
- ✅ **Razorpay Checkout** - Seamless payment experience
- ✅ **Server-Side Verification** - HMAC SHA-256 signature verification for security
- ✅ **Order Creation** - Automatic order generation after successful payment

### 👨‍💼 Admin Dashboard
- ✅ **Product Management** - Add, edit, delete products with image uploads
- ✅ **Order Management** - View orders, update status, manage fulfillment
- ✅ **User Management** - View all users, manage roles
- ✅ **Revenue Analytics** - Track sales, revenue, and performance metrics

### 🎨 UI/UX
- ✅ **Dark Glassmorphism Theme** - Modern purple-to-green gradient background
- ✅ **Responsive Design** - Mobile-first approach with Tailwind CSS
- ✅ **Smooth Animations** - Framer Motion-style transitions, hover effects
- ✅ **Infinite Marquee** - Luxury brand ticker with auto-pause on hover
- ✅ **Mobile Optimized** - Touch-friendly, fast, and accessible

---

## 🛠 Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| **React 19** | UI Library with latest features |
| **Vite** | Lightning-fast build tool and dev server |
| **React Router v6** | Client-side routing with protected routes |
| **Tailwind CSS v4** | Utility-first CSS framework |
| **Axios** | HTTP client with interceptors for API calls |
| **React Context API** | State management (Auth, Cart, Wishlist) |

### Backend
| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime |
| **Express.js** | Web framework with MVC pattern |
| **MongoDB Atlas** | NoSQL database (free M0 tier) |
| **Mongoose** | ODM for MongoDB with schema validation |
| **JWT** | Secure token-based authentication |
| **bcryptjs** | Password hashing for security |
| **Nodemailer** | Email service for OTP verification |
| **google-auth-library** | Google OAuth2 integration |
| **Razorpay** | Payment gateway integration |

### Security & Middleware
| Technology | Purpose |
|------------|---------|
| **Helmet** | HTTP security headers |
| **CORS** | Cross-Origin Resource Sharing |
| **Express Rate Limit** | DDoS protection on auth endpoints |
| **JWT Middleware** | Protected route authentication |
| **Sanitization** | Input validation and sanitization |

---

## 📁 Project Architecture

```
SSS-project/
├── backend/                          # Node.js + Express REST API
│   ├── src/
│   │   ├── config/                   # DB connection & Razorpay setup
│   │   │   ├── db.js                 # MongoDB connection
│   │   │   └── razorpay.js           # Razorpay configuration
│   │   ├── controllers/              # Business logic
│   │   │   ├── authController.js     # Login, Register, OTP, Google Auth
│   │   │   ├── productController.js  # CRUD operations
│   │   │   ├── cartController.js     # Cart management
│   │   │   ├── orderController.js    # Order processing
│   │   │   └── userController.js     # User management
│   │   ├── middleware/               # Express middleware
│   │   │   ├── authMiddleware.js     # JWT verification
│   │   │   ├── adminMiddleware.js    # Admin role check
│   │   │   ├── uploadMiddleware.js   # Multer file upload
│   │   │   ├── errorMiddleware.js    # Global error handler
│   │   │   └── rateLimiter.js        # Rate limiting
│   │   ├── models/                   # Mongoose schemas
│   │   │   ├── User.js               # User schema with roles
│   │   │   ├── Product.js            # Product schema
│   │   │   ├── Cart.js               # Cart schema
│   │   │   └── Order.js              # Order schema
│   │   ├── routes/                   # API endpoints
│   │   │   ├── authRoutes.js         # /api/auth/*
│   │   │   ├── productRoutes.js      # /api/products/*
│   │   │   ├── cartRoutes.js         # /api/cart/*
│   │   │   ├── orderRoutes.js        # /api/orders/*
│   │   │   └── userRoutes.js         # /api/users/*
│   │   ├── seeds/                    # Database seeding
│   │   │   └── seed.js               # Sample products & users
│   │   ├── utils/                    # Utility functions
│   │   │   ├── generateToken.js      # JWT token generator
│   │   │   └── emailService.js       # Nodemailer configuration
│   │   └── server.js                 # Express server entry point
│   ├── .env.example                  # Environment variables template
│   └── package.json
│
├── frontend/                         # React (Vite) + Tailwind CSS
│   ├── src/
│   │   ├── api/                      # API layer
│   │   │   └── client.js             # Axios instance with interceptors
│   │   ├── components/               # Reusable components
│   │   │   ├── common/               # Navbar, Footer, Icons
│   │   │   ├── products/             # ProductCard, Filters
│   │   │   └── auth/                 # ProtectedRoute, Loading
│   │   ├── context/                  # State management
│   │   │   ├── AuthContext.jsx       # Authentication state
│   │   │   ├── CartContext.jsx       # Shopping cart state
│   │   │   └── WishlistContext.jsx   # Wishlist state
│   │   ├── pages/                    # Page components
│   │   │   ├── HomePage.jsx          # Landing page
│   │   │   ├── ShopPage.jsx          # Product listing
│   │   │   ├── ProductDetailPage.jsx # Product details
│   │   │   ├── CartPage.jsx          # Shopping cart
│   │   │   ├── CheckoutPage.jsx      # Checkout process
│   │   │   ├── LoginPage.jsx         # Login
│   │   │   ├── RegisterPage.jsx      # Registration
│   │   │   ├── SellerPage.jsx        # Seller dashboard
│   │   │   ├── AdminPage.jsx         # Admin dashboard
│   │   │   └── DeveloperPage.jsx     # Portfolio page
│   │   ├── App.jsx                   # App routing
│   │   ├── index.css                 # Global styles
│   │   └── main.jsx                  # React entry point
│   ├── public/                       # Static assets
│   │   └── google1c0a720815f36b2e.html # Google verification
│   ├── .env.example                  # Environment variables template
│   └── package.json
│
├── .gitignore                        # Git ignore rules
├── package.json                      # Root scripts
└── README.md                         # This file
```

---

## 🔐 Security Features

### Authentication Security
- ✅ **JWT Token Validation** - Server-side token verification with expiration
- ✅ **Password Hashing** - bcryptjs with salt rounds for secure password storage
- ✅ **Rate Limiting** - 100 requests per 15 minutes on auth endpoints
- ✅ **CORS Configuration** - Whitelisted origins for API access
- ✅ **Helmet Headers** - Security headers for HTTP requests
- ✅ **Input Sanitization** - Mongoose schema validation + manual sanitization

### Payment Security
- ✅ **Server-Side Signature Verification** - Razorpay HMAC SHA-256 verification
- ✅ **Order Id Validation** - Prevents order manipulation
- ✅ **Amount Verification** - Server validates payment amount before order creation

### Data Protection
- ✅ **Environment Variables** - All secrets in .env (never committed)
- ✅ **MongoDB Atlas** - Encrypted at rest, network encryption
- ✅ **HTTPS Only** - Production uses SSL/TLS
- ✅ **Session Management** - localStorage + sessionStorage fallback for private browsing

---

## 📱 UI/UX Highlights

### Design System
- **Color Palette:** Purple-to-green gradient (`#2d1057` → `#0f2e2a`)
- **Typography:** Plus Jakarta Sans (modern, clean)
- **Style:** Dark glassmorphism with neon accents
- **Animations:** Smooth transitions, hover effects, fade-in animations

### Responsive Design
- **Mobile-First:** Optimized for 375px+ viewport
- **Touch Targets:** Minimum 44px for buttons/links
- **Performance:** GPU acceleration, optimized images
- **Accessibility:** ARIA labels, semantic HTML

### Key UI Components
- **Animated Marquee:** Luxury brand ticker with pause on hover
- **Product Cards:** Hover effects, wishlist toggle, rating display
- **Order Timeline:** Visual progress tracker
- **Admin Dashboard:** Revenue cards, status updaters, product grid

---

## 🚀 Deployment

### Live URLs
- **Frontend:** [https://shopco.sbs](https://shopco.sbs) (Vercel)
- **Backend API:** [https://sss-project-jc2m.onrender.com](https://sss-project-jc2m.onrender.com) (Render)
- **Database:** MongoDB Atlas (Free M0 Tier)

### Deployment Architecture
```
┌─────────────┐         ┌─────────────┐         ┌─────────────┐
│   Vercel    │────────▶│   Render    │────────▶│ MongoDB     │
│  (Frontend) │  HTTPS  │  (Backend)  │  HTTPS  │   Atlas     │
└─────────────┘         └─────────────┘         └─────────────┘
```

### Environment Variables

**Frontend (.env):**
```env
VITE_API_URL=https://sss-project-jc2m.onrender.com
VITE_GOOGLE_CLIENT_ID=your-google-client-id
VITE_RAZORPAY_KEY_ID=your-razorpay-key-id
```

**Backend (.env):**
```env
NODE_ENV=production
MONGO_URI=mongodb+srv://...
JWT_SECRET=your-jwt-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=https://shopco.sbs
CORS_ORIGINS=https://shopco.sbs,https://ssproduct.vercel.app
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret
EMAIL_USER=your-email
EMAIL_PASS=your-app-password
CLOUDINARY_CLOUD_NAME=your-cloudinary-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

---

## 💡 What Recruiters Look For

### ✅ Demonstrated Skills

#### 1. **Full-Stack Development**
- **Frontend:** React, Vite, Tailwind CSS, React Router
- **Backend:** Node.js, Express.js, REST API design
- **Database:** MongoDB, Mongoose, schema design
- **Integration:** Third-party APIs (Google, Razorpay, Nodemailer)

#### 2. **Authentication & Security**
- JWT token implementation
- Google OAuth2 integration
- Password hashing with bcryptjs
- Rate limiting and CORS configuration
- Server-side payment verification

#### 3. **State Management**
- React Context API for global state
- Custom hooks for reusable logic
- LocalStorage/SessionStorage handling
- State persistence across page refreshes

#### 4. **API Design**
- RESTful API structure
- Error handling middleware
- Request/response interceptors
- Protected routes with middleware

#### 5. **Payment Integration**
- Razorpay checkout integration
- Server-side signature verification
- Order creation and management
- Webhook handling (future)

#### 6. **File Uploads**
- Multer middleware for file uploads
- Cloudinary integration for image storage
- Image optimization and CDN

#### 7. **Responsive Design**
- Mobile-first approach
- Tailwind CSS utility classes
- Cross-browser compatibility
- Performance optimization

#### 8. **Deployment**
- Vercel for frontend deployment
- Render for backend deployment
- MongoDB Atlas for database
- Environment variable management
- CI/CD (Git-based auto-deploy)

#### 9. **Problem Solving**
- Debugging authentication issues
- Handling CORS errors
- Optimizing for mobile devices
- Fixing scroll performance issues
- Managing state across route changes

#### 10. **Code Quality**
- Clean, modular code structure
- Reusable components
- Proper error handling
- Environment variable management
- Git commit history

---

## 🎓 Interview Preparation

### Common Interview Questions & Answers

#### Q1: How did you implement authentication?
**Answer:** I implemented JWT-based authentication with Google OAuth2 and Gmail OTP verification. The frontend stores tokens in localStorage with sessionStorage fallback for private browsing. The backend uses middleware to verify tokens on protected routes. I also implemented rate limiting to prevent brute-force attacks.

#### Q2: How do you handle state management?
**Answer:** I use React Context API for global state management (Auth, Cart, Wishlist). This avoids prop drilling and provides a clean way to manage app-wide state. For local component state, I use React's useState and useEffect hooks.

#### Q3: How do you secure payment transactions?
**Answer:** I use Razorpay for payment processing. After the frontend receives a payment success response, the backend verifies the payment signature using HMAC SHA-256 to ensure the payment was genuine. Only after successful verification do I create the order in the database.

#### Q4: How do you handle CORS?
**Answer:** I configured CORS in Express with whitelisted origins (Vercel domains, localhost). I also enabled credentials for cookie support and allowed necessary headers like Authorization and Content-Type.

#### Q5: How do you optimize for mobile performance?
**Answer:** I use a mobile-first approach with Tailwind CSS. I implemented GPU acceleration with CSS transforms to prevent white flashes during scrolling. I also optimized images with proper dimensions and quality settings, and used responsive breakpoints.

#### Q6: How do you handle errors?
**Answer:** I have a global error middleware in Express that catches all errors and returns consistent error responses. On the frontend, I use Axios interceptors to handle 401 errors (token expiry) and network errors separately. I also show user-friendly error messages in the UI.

#### Q7: How do you deploy the application?
**Answer:** The frontend is deployed on Vercel, which automatically builds and deploys on push to GitHub. The backend is deployed on Render, which also auto-deploys from GitHub. The database is MongoDB Atlas, which provides a free tier for development. I use environment variables to manage secrets across environments.

#### Q8: What challenges did you face?
**Answer:**
1. **CORS issues:** Fixed by properly configuring origins and headers
2. **Mobile scroll white flash:** Fixed with GPU acceleration and CSS transforms
3. **Authentication persistence:** Fixed with localStorage/sessionStorage fallback
4. **Payment verification:** Implemented server-side signature verification for security
5. **Responsive design:** Used Tailwind's responsive utilities and mobile-first approach

---

## 🛠 Local Setup

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas account (free tier)
- Google Cloud Console account (for OAuth2)
- Razorpay account (for payments)

### Installation Steps

```bash
# 1. Clone the repository
git clone https://github.com/siddharthagupta3/SSS-project.git
cd SSS-project

# 2. Install backend dependencies
cd backend
npm install

# 3. Create .env file in backend/
cp .env.example .env
# Add your environment variables (see Deployment section)

# 4. Seed the database
npm run seed

# 5. Start backend server
npm run dev
# Backend runs on http://localhost:5000

# 6. Install frontend dependencies (new terminal)
cd frontend
npm install

# 7. Create .env file in frontend/
cp .env.example .env
# Add: VITE_API_URL=http://localhost:5000

# 8. Start frontend server
npm run dev
# Frontend runs on http://localhost:5173
```

### Google OAuth2 Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 Client ID credentials
5. Add authorized JavaScript origins:
   - `http://localhost:5173`
   - `http://127.0.0.1:5173`
   - `https://shopco.sbs`
   - `https://ssproduct.vercel.app`
6. Copy Client ID to `.env` files

---

## 📸 Screenshots

### Home Page
- Hero section with fashion model image
- Luxury brand marquee (VERSACE, ZARA, GUCCI, etc.)
- Featured products grid
- Stats section (200+ Brands, 2,000+ Products, 30K+ Customers)

### Product Page
- Product images with gallery
- Size and color selection
- PIN code delivery checker
- Bank offers and coupons
- Customer reviews with star ratings

### Authentication
- Login with Google OAuth2
- Email registration with OTP verification
- Forgot password with OTP reset
- Password confirmation

### Cart & Checkout
- Shopping cart with quantity management
- Address form with Indian states dropdown
- Payment method selection
- Razorpay checkout integration

### Admin Dashboard
- Revenue analytics cards
- Product management (Add/Edit/Delete)
- Order management with status updates
- User management

---

## 🔮 Future Scope

### Planned Features
- [ ] **AI Product Descriptions** - Groq API integration for auto-generated descriptions
- [ ] **Seller Dashboard** - Enhanced seller analytics and product management
- [ ] **Shipping Labels** - Generate shipping labels for orders
- [ ] **Real-time Notifications** - WebSocket-based order updates
- [ ] **Chat Support** - Customer service chat integration
- [ ] **Product Comparison** - Compare multiple products side-by-side
- [ ] **Advanced Search** - Elasticsearch integration for powerful search
- [ ] **Recommendation Engine** - ML-based product recommendations
- [ ] **Multi-language Support** - Hindi, Tamil, Telugu, etc.
- [ ] **Analytics Dashboard** - Google Analytics integration

### Technical Improvements
- [ ] **Unit Tests** - Jest + React Testing Library
- [ ] **E2E Tests** - Cypress or Playwright
- [ ] **CI/CD Pipeline** - GitHub Actions for automated testing
- [ ] **Docker** - Containerization for easy deployment
- [ ] **Redis** - Caching layer for performance
- [ ] **GraphQL** - Alternative to REST API
- [ ] **TypeScript** - Type safety for better code quality

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Developer

**Siddhartha Gupta**

- 🌐 [Portfolio](https://Siddharthagupta.vercel.app)
- 💼 [LinkedIn](https://www.linkedin.com/in/Siddharthagupta3)
- 🐙 [GitHub](https://github.com/Siddharthagupta3)
- 📧 [Email](mailto:siddharthagupta3@example.com)

---

<div align="center">

**⭐ If you like this project, please give it a star!**

Made with ❤️ by Siddhartha Gupta

</div>

