# 🛍️ ZenvyMart

### A Modern Full-Stack E-Commerce Platform

ZenvyMart is a modern, responsive and scalable e-commerce web application built with **React, Node.js, Express, MongoDB and Tailwind CSS**.

It provides a complete shopping experience including product discovery, categories, authentication, wishlist, cart management, reviews and order management.

---

## 🌐 Live Demo

🚀 **Live Website:**  
https://zenvymart.onrender.com

📦 **GitHub Repository:**  
https://github.com/urankit19/ZenvyMart

---

## ✨ Features

### 🛒 Shopping

- Browse all products
- Product search
- Category filtering
- Price filtering
- Product sorting
- Product details
- Responsive product grid

### ❤️ Wishlist

- Add products to wishlist
- Remove products from wishlist
- Wishlist management for authenticated users

### 🛍️ Shopping Cart

- Add products to cart
- Update product quantity
- Remove products
- Cart total calculation
- Persistent cart management

### 👤 Authentication

- User registration
- User login
- JWT-based authentication
- Secure password hashing
- Protected routes
- Authentication-aware UI

### ⭐ Reviews

- Add product reviews
- Display ratings
- Review management
- User-specific review handling

### 📦 Orders

- Create orders
- Order history
- Order details
- Order status management

### 👨‍💼 Admin

- Product management
- Category management
- Order management
- Admin-protected routes

---

## 🧰 Tech Stack

### Frontend

- React
- Vite
- React Router
- Axios
- Tailwind CSS
- Lucide React

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- Cookie Parser
- CORS

### Deployment

- GitHub
- Render
- MongoDB Atlas

---

## 🏗️ Architecture

```text
                    ┌─────────────────────┐
                    │      ZenvyMart      │
                    │    React Frontend   │
                    └──────────┬──────────┘
                               │
                               │ REST API
                               ▼
                    ┌─────────────────────┐
                    │    Express Server   │
                    │      Node.js        │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │    MongoDB Atlas    │
                    │      Database       │
                    └─────────────────────┘